import { useAuth } from "@/hooks/use-auth";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { User, Settings, Package, Heart, LogOut, Activity, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const [, setLocation] = useLocation();
    const { toast } = useToast();
    const [editData, setEditData] = useState({ username: "", password: "" });

    if (!user) {
        setLocation("/auth");
        return null;
    }

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await apiRequest("PATCH", `/api/admin/users/${user.id}`, editData);
            if (res.ok) {
                toast({ title: "Success", description: "Profile updated. Please log in again if username changed." });
                queryClient.invalidateQueries({ queryKey: ["/api/user"] });
            }
        } catch (err: any) {
            toast({ title: "Error", description: err.message, variant: "destructive" });
        }
    };

    const isElite = user.role === 'admin';

    return (
        <div className="min-h-screen bg-[#050505] text-white">
            <Navbar />

            <main className="container mx-auto px-6 pt-32 pb-20">
                <div className="flex flex-col md:flex-row gap-12 items-start">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="w-full md:w-1/3 space-y-8"
                    >
                        <div className="bg-white/5 border border-white/10 p-10 text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />

                            <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-6 flex items-center justify-center border border-white/10 group overflow-hidden">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={40} className="text-white/20 group-hover:text-primary transition-colors" />
                                )}
                            </div>

                            <h2 className="text-2xl font-serif mb-1 uppercase tracking-tighter">{user.username}</h2>
                            <p className="text-primary text-[10px] uppercase tracking-[0.3em] font-bold mb-6 italic opacity-80">
                                {user.role === 'admin' && 'Strategic Architect'}
                            </p>

                            <div className="space-y-2 text-sm text-white/50 font-light text-center mb-8">
                                <p>{user.email}</p>
                                <p>{user.phone}</p>
                            </div>

                            <div className="pt-8 border-t border-white/5 space-y-4">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button className="w-full bg-white/5 border border-white/10 text-white rounded-none hover:bg-white hover:text-black transition-all gap-2 uppercase tracking-widest text-[10px]">
                                            <Edit3 size={14} /> Edit Identity
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="bg-[#0a0a0a] border-white/10 text-white rounded-none">
                                        <DialogHeader>
                                            <DialogTitle className="font-serif">Update Member Details</DialogTitle>
                                            <DialogDescription className="text-white/40">Keep your sanctuary profile current.</DialogDescription>
                                        </DialogHeader>
                                        <form onSubmit={handleUpdate} className="space-y-6 pt-4">
                                            <div className="space-y-2">
                                                <Label className="text-white/60 uppercase tracking-widest text-[10px]">Display Name</Label>
                                                <Input defaultValue={user.username} onChange={e => setEditData(prev => ({ ...prev, username: e.target.value }))} className="bg-white/5 border-white/10 text-white rounded-none" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-white/60 uppercase tracking-widest text-[10px]">New Password</Label>
                                                <Input type="password" placeholder="Min 8 characters, no spaces" onChange={e => setEditData(prev => ({ ...prev, password: e.target.value }))} className="bg-white/5 border-white/10 text-white rounded-none" />
                                            </div>
                                            <Button type="submit" className="w-full bg-primary text-black rounded-none uppercase tracking-widest text-xs font-bold py-6">Apply Changes</Button>
                                        </form>
                                    </DialogContent>
                                </Dialog>

                                <Button variant="ghost" onClick={() => logout()} className="w-full text-white/40 hover:text-red-500 transition-all gap-2 uppercase tracking-widest text-[10px]">
                                    <LogOut size={14} /> Logout
                                </Button>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 p-8">
                            <h3 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6 flex items-center gap-2">
                                <Activity size={14} className="text-primary" /> Member Milestones
                            </h3>
                            <div className="space-y-6">
                                <p className="text-sm text-white/30 italic font-light">Journey commenced on {new Date(user.createdAt!).toLocaleDateString()}.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Content Area */}
                    <div className="flex-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 border border-white/10 p-12 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors" />
                            <h1 className="text-5xl font-serif mb-6 leading-tight relative z-10">Welcome to your <br /> <span className="text-primary font-light italic">Private Sanctuary</span></h1>
                            <p className="text-white/40 max-w-xl leading-relaxed font-light relative z-10">
                                This is your exclusive portal at R3 Interior Farm & Builder. Manage your design requests, track your villa progress, and explore curated collections tailored specifically for your taste.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <section className="bg-white/5 border border-white/10 p-10 flex flex-col items-center justify-center text-center space-y-4 group transition-all hover:border-primary/20">
                                <div className="w-16 h-16 bg-white/5 border border-white/5 rounded-full flex items-center justify-center text-primary/40 group-hover:text-primary transition-colors">
                                    <Package size={28} />
                                </div>
                                <h3 className="text-xl font-serif uppercase tracking-tighter">Collections</h3>
                                <p className="text-sm text-white/30 font-light">Your curated material selections and furniture orders will appear here once secured.</p>
                                <Button className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-black transition-all rounded-none uppercase tracking-widest text-[9px] px-8 py-2 mt-4">
                                    Shop Curated Items
                                </Button>
                            </section>

                            <section className="bg-white/5 border border-white/10 p-10 flex flex-col items-center justify-center text-center space-y-4 group transition-all hover:border-primary/20">
                                <div className="w-16 h-16 bg-white/5 border border-white/5 rounded-full flex items-center justify-center text-primary/40 group-hover:text-primary transition-colors">
                                    <Heart size={28} />
                                </div>
                                <h3 className="text-xl font-serif uppercase tracking-tighter">Moodboard</h3>
                                <p className="text-sm text-white/30 font-light">Every choice reflects a piece of your vision. Explore your savored designs and inspirations.</p>
                                <Button className="bg-white/5 text-white/60 border border-white/10 hover:bg-white hover:text-black transition-all rounded-none uppercase tracking-widest text-[9px] px-8 py-2 mt-4">
                                    View Private Board
                                </Button>
                            </section>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
