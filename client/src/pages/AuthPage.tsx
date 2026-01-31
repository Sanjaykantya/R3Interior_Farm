import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Mail, Lock, User, Phone, ArrowLeft, Info } from "lucide-react";
import { Link } from "wouter";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

export default function AuthPage() {
    const [, setLocation] = useLocation();
    const { login, register, user, isLoading } = useAuth();
    const { toast } = useToast();
    const [forgotEmail, setForgotEmail] = useState("");
    const [isForgotLoading, setIsForgotLoading] = useState(false);

    const loginForm = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: { username: "", password: "" },
    });

    const signupForm = useForm({
        resolver: zodResolver(insertUserSchema),
        defaultValues: { username: "", password: "", email: "", phone: "" },
    });

    const handleForgotPass = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsForgotLoading(true);
        try {
            const res = await apiRequest("POST", "/api/forgot-password", { email: forgotEmail });
            const data = await res.json();
            toast({ title: "Success", description: data.message });
        } catch (err: any) {
            toast({ title: "Error", description: err.message, variant: "destructive" });
        } finally {
            setIsForgotLoading(false);
        }
    };

    if (user) {
        setLocation(user.role === "admin" ? "/admin" : "/profile");
        return null;
    }

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />

            <Link href="/" className="absolute top-8 left-8 text-white/50 hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest text-xs">
                <ArrowLeft size={16} /> Back to Home
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10">
                    <h1 className="font-serif text-4xl text-white mb-2">R3 <span className="text-primary font-bold">INTERIOR FARM</span> & <span className="text-primary font-bold">BUILDER</span></h1>
                    <p className="text-white/40 uppercase tracking-[0.2em] text-[10px]">Excellence in every detail</p>
                </div>

                <Tabs defaultValue="login" className="w-full">
                    <TabsList className="grid grid-cols-2 w-full bg-white/5 border border-white/10 p-1 rounded-none mb-8">
                        <TabsTrigger value="login" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-[10px] py-3">Login</TabsTrigger>
                        <TabsTrigger value="signup" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-[10px] py-3">Sign Up</TabsTrigger>
                    </TabsList>

                    <TabsContent value="login">
                        <Card className="bg-white/5 border-white/10 rounded-none backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="text-white font-serif">Welcome Back</CardTitle>
                                <CardDescription className="text-white/40">Enter your credentials to access your luxury dashboard.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={loginForm.handleSubmit((data) => login(data))} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">Username</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 text-white/20" size={18} />
                                            <Input {...loginForm.register("username")} className="bg-white/5 border-white/10 text-white pl-10 focus:border-primary/50 transition-colors rounded-none h-12" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <Label className="text-white/60 uppercase tracking-widest text-[10px]">Password</Label>
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button type="button" className="text-[10px] uppercase text-primary/50 hover:text-primary transition-colors tracking-widest">Forgot Password?</button>
                                                </DialogTrigger>
                                                <DialogContent className="bg-[#0a0a0a] border-white/10 text-white rounded-none">
                                                    <DialogHeader>
                                                        <DialogTitle className="font-serif">Reset Password</DialogTitle>
                                                        <DialogDescription className="text-white/40 font-light">Enter your email to receive a temporary password.</DialogDescription>
                                                    </DialogHeader>
                                                    <form onSubmit={handleForgotPass} className="space-y-6 pt-4">
                                                        <div className="space-y-2">
                                                            <Label className="text-white/60 uppercase tracking-widest text-[10px]">Email Address</Label>
                                                            <Input value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} type="email" placeholder="email@gmail.com" required className="bg-white/5 border-white/10 text-white focus:border-primary/50 transition-colors rounded-none" />
                                                        </div>
                                                        <Button type="submit" disabled={isForgotLoading} className="w-full bg-primary text-black rounded-none uppercase tracking-widest text-xs font-bold py-6">
                                                            {isForgotLoading ? "Sending..." : "Send Reset Code"}
                                                        </Button>
                                                    </form>
                                                </DialogContent>
                                            </Dialog>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 text-white/20" size={18} />
                                            <Input type="password" {...loginForm.register("password")} className="bg-white/5 border-white/10 text-white pl-10 focus:border-primary/50 transition-colors rounded-none h-12" />
                                        </div>
                                    </div>
                                    <Button type="submit" disabled={isLoading} className="w-full bg-primary text-black uppercase tracking-widest font-bold py-6 mt-4 hover:bg-white transition-all rounded-none">
                                        {isLoading ? "Authenticating..." : "Login"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="signup">
                        <Card className="bg-white/5 border-white/10 rounded-none backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="text-white font-serif">Join the Elite</CardTitle>
                                <CardDescription className="text-white/40">Create an account to start your journey with R3 Interior Farm & Builder.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={signupForm.handleSubmit((data) => register(data))} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">Username</Label>
                                        <Input {...signupForm.register("username")} className="bg-white/5 border-white/10 text-white focus:border-primary/50 transition-colors rounded-none" />
                                        <p className="text-[9px] text-white/30 italic flex items-center gap-1"><Info size={10} /> Must be unique, no spaces allowed.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">Email</Label>
                                        <Input {...signupForm.register("email")} placeholder="example@gmail.com" className="bg-white/5 border-white/10 text-white focus:border-primary/50 transition-colors rounded-none" />
                                        <p className="text-[9px] text-white/30 italic flex items-center gap-1"><Info size={10} /> Valid email (e.g. .com, .in) required.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">Phone</Label>
                                        <Input {...signupForm.register("phone")} className="bg-white/5 border-white/10 text-white focus:border-primary/50 transition-colors rounded-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">Password</Label>
                                        <Input type="password" {...signupForm.register("password")} className="bg-white/5 border-white/10 text-white focus:border-primary/50 transition-colors rounded-none" />
                                        <p className="text-[9px] text-white/30 italic flex items-center gap-1"><Info size={10} /> Min 8 characters, no spaces allowed.</p>
                                    </div>
                                    <Button type="submit" disabled={isLoading} className="w-full bg-primary text-black uppercase tracking-widest font-bold py-6 mt-4 hover:bg-white transition-all rounded-none">
                                        {isLoading ? "Creating Account..." : "Sign Up"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-12 text-center"
                >
                    <p className="text-white/20 text-[10px] uppercase tracking-widest mb-4">Are you a team member?</p>
                    <Link href="/admin">
                        <a className="text-primary/40 hover:text-primary transition-colors text-[10px] uppercase tracking-[0.2em] underline decoration-primary/20 underline-offset-8">
                            Admin Portal Access
                        </a>
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}
