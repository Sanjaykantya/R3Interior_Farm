import { useRoute } from "wouter";
import { useProject } from "@/hooks/use-projects";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function ProjectDetail() {
  const [match, params] = useRoute("/projects/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { data: project, isLoading } = useProject(id);

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-primary">Loading masterpiece...</div>;
  }

  if (!project) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-white">Project not found</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-20 bg-gradient-to-t from-black via-black/50 to-transparent">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link href="/" className="inline-flex items-center text-white/60 hover:text-white mb-6 uppercase text-xs tracking-widest transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
              </Link>
              <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">{project.title}</h1>
              <div className="flex items-center text-primary space-x-6 uppercase tracking-wider text-sm font-medium">
                <span>{project.category}</span>
                <span className="w-1 h-1 bg-white/50 rounded-full" />
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> {project.location}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-serif text-white mb-8">The Vision</h2>
            <div className="prose prose-invert prose-lg max-w-none text-white/70">
              <p className="leading-relaxed whitespace-pre-line">{project.description}</p>
            </div>
          </div>
          
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-white/5 border border-white/10 p-8">
              <h3 className="text-xl font-serif text-white mb-6">Project Details</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/40">Status</span>
                  <span className="text-white">Completed 2024</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/40">Area</span>
                  <span className="text-white">12,500 sq.ft</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/40">Lead Architect</span>
                  <span className="text-white">Ar. R. Kapoor</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
