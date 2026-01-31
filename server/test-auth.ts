import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, "..", "sqlite.db");
const db = new Database(dbPath);

async function testLogin(username, password) {
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
    if (!user) {
        console.log(`User ${username} not found`);
        return;
    }
    const match = await bcrypt.compare(password, user.password);
    console.log(`Login test for ${username}: ${match ? 'SUCCESS' : 'FAILED'}`);
    console.log(`Stored hash: ${user.password}`);
}

testLogin("admin", "admin123");
