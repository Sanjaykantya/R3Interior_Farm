import { useQuery, useMutation } from "@tanstack/react-query";
import { Inquiry, User } from "@shared/schema";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Users, FileText, Activity, LogOut, Search, ShieldCheck, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const { toast } = useToast();
    const [, setLocation] = useLocation();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [editMode, setEditMode] = useState(false);
    const [editData, setEditData] = useState({ username: "", password: "" });

    const { data: inquiries } = useQuery<Inquiry[]>({
        queryKey: ["/api/admin/inquiries"],
    });

    const { data: usersList } = useQuery<User[]>({
        queryKey: ["/api/admin/users"],
    });

    const { data: stats } = useQuery<{ totalInquiries: number, activeUsers: number, siteVisits: number }>({
        queryKey: ["/api/admin/stats"],
    });

    const updateUserMutation = useMutation({
        mutationFn: async ({ id, data }: { id: number, data: any }) => {
            const res = await apiRequest("PATCH", `/api/admin/users/${id}`, data);
            return await res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
            toast({ title: "Updated", description: "User details updated successfully." });
            setEditMode(false);
        }
    });

    if (!user || user.role !== "admin") {
        setLocation("/auth");
        return null;
    }

    const handleUpdateSelf = (e: React.FormEvent) => {
        e.preventDefault();
        updateUserMutation.mutate({ id: user.id, data: editData });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white">
            <Navbar />

            <div className="container mx-auto px-6 pt-32 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-serif mb-2">Admin <span className="text-primary italic font-light">Control Center</span></h1>
                        <p className="text-white/40 uppercase tracking-widest text-xs">R3 Interior Farm & Builder Management</p>
                    </div>

                    <div className="flex gap-4">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button className="bg-white/5 border border-white/10 rounded-none hover:bg-primary hover:text-black transition-all gap-2 uppercase tracking-widest text-[10px]">
                                    <ShieldCheck size={16} /> Admin Settings
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-[#0a0a0a] border-white/10 text-white rounded-none">
                                <DialogHeader>
                                    <DialogTitle className="font-serif">Update Admin Identity</DialogTitle>
                                    <DialogDescription className="text-white/40 font-light">Change your administrative credentials.</DialogDescription>
                                </DialogHeader>
                                <form onSubmit={handleUpdateSelf} className="space-y-6 pt-4">
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">New Username</Label>
                                        <Input defaultValue={user.username} onChange={(e) => setEditData(prev => ({ ...prev, username: e.target.value }))} className="bg-white/5 border-white/10 text-white rounded-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-white/60 uppercase tracking-widest text-[10px]">New Password</Label>
                                        <Input type="password" placeholder="Leave blank to keep current" onChange={(e) => setEditData(prev => ({ ...prev, password: e.target.value }))} className="bg-white/5 border-white/10 text-white rounded-none" />
                                    </div>
                                    <Button type="submit" className="w-full bg-primary text-black rounded-none font-bold uppercase tracking-widest text-xs py-6">Save Changes</Button>
                                </form>
                            </DialogContent>
                        </Dialog>

                        <Button variant="outline" onClick={() => logout()} className="bg-white/5 border-white/10 rounded-none hover:bg-red-500 hover:text-white transition-all gap-2 uppercase tracking-widest text-[10px]">
                            <LogOut size={16} /> Logout
                        </Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {[
                        { label: "Total Inquiries", value: stats?.totalInquiries ?? 0, icon: FileText },
                        { label: "Registered Users", value: stats?.activeUsers ?? 0, icon: Users },
                        { label: "Real-time Visits", value: stats?.siteVisits ?? 0, icon: Activity },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/5 border border-white/10 p-8 flex items-center justify-between group overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={120} strokeWidth={1} />
                            </div>
                            <div className="relative z-10">
                                <p className="text-white/40 uppercase tracking-widest text-[10px] mb-2">{stat.label}</p>
                                <p className="text-4xl font-serif text-primary">{stat.value}</p>
                            </div>
                            <stat.icon className="text-white/10 relative z-10" size={40} strokeWidth={1} />
                        </motion.div>
                    ))}
                </div>

                <Tabs defaultValue="inquiries" className="w-full">
                    <TabsList className="bg-white/5 border border-white/10 p-1 rounded-none mb-8 w-fit">
                        <TabsTrigger value="inquiries" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-[10px] px-8 py-3">Inquiries</TabsTrigger>
                        <TabsTrigger value="users" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-[10px] px-8 py-3">User Database</TabsTrigger>
                    </TabsList>

                    <TabsContent value="inquiries">
                        <Card className="bg-white/5 border-white/10 rounded-none overflow-hidden">
                            <CardHeader className="border-b border-white/5 bg-white/[0.02] py-6">
                                <CardTitle className="text-xl font-serif">Luxury Leads</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 text-white/40 uppercase tracking-widest text-[10px]">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">Customer</th>
                                                <th className="px-6 py-4 font-medium">Source</th>
                                                <th className="px-6 py-4 font-medium">Contact</th>
                                                <th className="px-6 py-4 font-medium">City</th>
                                                <th className="px-6 py-4 font-medium">Requirement</th>
                                                <th className="px-6 py-4 font-medium">Status</th>
                                                <th className="px-6 py-4 font-medium">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {inquiries?.map((inquiry) => (
                                                <tr key={inquiry.id} className="hover:bg-white/[0.02] transition-colors group">
                                                    <td className="px-6 py-6 font-serif">{inquiry.name}</td>
                                                    <td className="px-6 py-6">
                                                        <Badge variant="outline" className={`rounded-none uppercase text-[8px] tracking-widest border-white/10 ${inquiry.source === 'telegram' ? 'bg-blue-500/10 text-blue-400' :
                                                                inquiry.source === 'api' ? 'bg-purple-500/10 text-purple-400' :
                                                                    'bg-green-500/10 text-green-400'
                                                            }`}>
                                                            {inquiry.source}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="text-sm font-light">{inquiry.email}</div>
                                                        <div className="text-xs text-white/30">{inquiry.phone}</div>
                                                    </td>
                                                    <td className="px-6 py-6 text-sm text-white/60 font-light">{inquiry.city}</td>
                                                    <td className="px-6 py-6 text-sm text-white/60 font-light max-w-xs truncate">{inquiry.requirement}</td>
                                                    <td className="px-6 py-6">
                                                        <Badge className="bg-primary/20 text-primary border-primary/20 rounded-none uppercase text-[8px] tracking-widest">
                                                            {inquiry.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button variant="ghost" className="text-primary hover:text-white uppercase tracking-widest text-[9px] gap-1 p-0 h-auto">
                                                                    <Search size={12} /> View Full
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="bg-[#0a0a0a] border-white/10 text-white rounded-none max-w-2xl">
                                                                <DialogHeader>
                                                                    <DialogTitle className="font-serif text-2xl">Inquiry Dossier</DialogTitle>
                                                                    <DialogDescription className="text-white/40 uppercase tracking-widest text-[10px]">Customer Requirement Analysis</DialogDescription>
                                                                </DialogHeader>
                                                                <div className="grid grid-cols-3 gap-8 py-8 border-t border-white/5 mt-4">
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Name</Label>
                                                                        <p className="text-xl font-serif">{inquiry.name}</p>
                                                                    </div>
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Source</Label>
                                                                        <Badge variant="outline" className="rounded-none uppercase text-[10px] tracking-widest bg-white/5">
                                                                            {inquiry.source || 'website'}
                                                                        </Badge>
                                                                    </div>
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">City</Label>
                                                                        <p className="text-xl font-serif transition-colors">{inquiry.city}</p>
                                                                    </div>
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Email</Label>
                                                                        <p className="font-light">{inquiry.email}</p>
                                                                    </div>
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Phone</Label>
                                                                        <p className="font-light">{inquiry.phone}</p>
                                                                    </div>
                                                                    <div>
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Received</Label>
                                                                        <p className="text-xs text-white/40">{new Date(inquiry.createdAt!).toLocaleString()}</p>
                                                                    </div>
                                                                    <div className="col-span-3">
                                                                        <Label className="text-primary uppercase tracking-[0.2em] text-[9px] mb-2 block">Detailed Vision</Label>
                                                                        <p className="text-white/70 font-light leading-relaxed bg-white/5 p-6 border border-white/5">{inquiry.requirement}</p>
                                                                    </div>
                                                                </div>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="users">
                        <Card className="bg-white/5 border-white/10 rounded-none overflow-hidden">
                            <CardHeader className="border-b border-white/5 bg-white/[0.02] py-6">
                                <CardTitle className="text-xl font-serif">Member Directory</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 text-white/40 uppercase tracking-widest text-[10px]">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">Username</th>
                                                <th className="px-6 py-4 font-medium">Role</th>
                                                <th className="px-6 py-4 font-medium">Contact</th>
                                                <th className="px-6 py-4 font-medium">Joined Date</th>
                                                <th className="px-6 py-4 font-medium">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {usersList?.map((u) => (
                                                <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                                                    <td className="px-6 py-6 font-serif flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs">
                                                            {u.username[0].toUpperCase()}
                                                        </div>
                                                        {u.username}
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <Badge className={`rounded-none uppercase text-[8px] tracking-widest ${u.role === 'admin' ? 'bg-primary text-black' : 'bg-white/10 text-white'}`}>
                                                            {u.role}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="text-sm font-light">{u.email}</div>
                                                        <div className="text-xs text-white/30">{u.phone}</div>
                                                    </td>
                                                    <td className="px-6 py-6 text-xs text-white/30 italic">
                                                        {new Date(u.createdAt!).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button variant="ghost" className="text-primary hover:text-white uppercase tracking-widest text-[9px] gap-1 p-0 h-auto">
                                                                    View Profile
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="bg-[#0a0a0a] border-white/10 text-white rounded-none">
                                                                <DialogHeader>
                                                                    <DialogTitle className="font-serif text-2xl">Member Dossier</DialogTitle>
                                                                </DialogHeader>
                                                                <div className="space-y-6 pt-4 border-t border-white/5 mt-4">
                                                                    <div className="flex items-center gap-6">
                                                                        <div className="w-20 h-20 bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-3xl font-serif">
                                                                            {u.username[0].toUpperCase()}
                                                                        </div>
                                                                        <div>
                                                                            <h3 className="text-2xl font-serif">{u.username}</h3>
                                                                            <p className="text-primary text-[10px] uppercase tracking-widest mt-1 italic opacity-70">{u.role === 'admin' ? 'Strategic Admin' : 'Elite Client'}</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="grid grid-cols-2 gap-4 bg-white/[0.02] p-6 border border-white/5">
                                                                        <div>
                                                                            <Label className="text-white/40 uppercase tracking-widest text-[8px] mb-1 block">Registered Email</Label>
                                                                            <p className="text-sm">{u.email}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label className="text-white/40 uppercase tracking-widest text-[8px] mb-1 block">Phone Number</Label>
                                                                            <p className="text-sm">{u.phone}</p>
                                                                        </div>
                                                                        <div className="col-span-2">
                                                                            <Label className="text-white/40 uppercase tracking-widest text-[8px] mb-1 block">Member Since</Label>
                                                                            <p className="text-sm">{new Date(u.createdAt!).toLocaleString()}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>

            <Footer />
        </div>
    );
}
