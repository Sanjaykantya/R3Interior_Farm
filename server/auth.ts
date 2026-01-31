import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import bcrypt from "bcryptjs";
import { storage } from "./storage";
import { User as SelectUser } from "@shared/schema";

declare global {
    namespace Express {
        interface User extends SelectUser { }
    }
}

async function hashPassword(password: string) {
    return await bcrypt.hash(password, 10);
}

async function comparePasswords(supplied: string, stored: string) {
    return await bcrypt.compare(supplied, stored);
}

export function setupAuth(app: Express) {
    app.use(session({
        secret: "r3-interior-farm-luxury",
        resave: false,
        saveUninitialized: false,
        store: storage.sessionStore,
        cookie: {
            secure: process.env.NODE_ENV === "production",
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        }
    }));

    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(new LocalStrategy(async (username, password, done) => {
        try {
            console.log(`[AUTH] Login attempt for username: ${username}`);
            const user = await storage.getUserByUsername(username);
            if (!user) {
                console.log(`[AUTH] User not found: ${username}`);
                return done(null, false, { message: "Invalid username or password" });
            }
            const isMatch = await comparePasswords(password, user.password);
            if (!isMatch) {
                console.log(`[AUTH] Password mismatch for: ${username}`);
                return done(null, false, { message: "Invalid username or password" });
            }
            console.log(`[AUTH] Login successful for: ${username}`);
            return done(null, user);
        } catch (err) {
            console.error(`[AUTH] Error in strategy:`, err);
            return done(err);
        }
    }));

    passport.serializeUser((user, done) => done(null, user.id));
    passport.deserializeUser(async (id: number, done) => {
        try {
            const user = await storage.getUser(id);
            done(null, user);
        } catch (err) {
            done(err);
        }
    });

    app.post("/api/register", async (req, res) => {
        try {
            const { username, password, email, phone } = req.body;
            const existingUser = await storage.getUserByUsername(username);
            if (existingUser) {
                return res.status(400).json({ message: "Username already exists" });
            }

            const hashedPassword = await hashPassword(password);
            const user = await storage.createUser({
                username,
                password: hashedPassword,
                email,
                phone,
            });

            req.login(user, (err) => {
                if (err) return res.status(500).json({ message: "Error logging in after registration" });
                res.status(201).json(user);
            });
        } catch (err: any) {
            res.status(500).json({ message: err.message });
        }
    });

    app.post("/api/login", passport.authenticate("local"), (req, res) => {
        res.json(req.user);
    });

    app.post("/api/logout", (req, res, next) => {
        req.logout((err) => {
            if (err) return next(err);
            res.sendStatus(200);
        });
    });

    app.get("/api/user", (req, res) => {
        if (!req.isAuthenticated()) return res.status(401).json({ message: "Not authenticated" });
        res.json(req.user);
    });
}
