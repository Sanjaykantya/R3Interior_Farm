import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { FloatingActions } from "@/components/FloatingActions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ComparisonSlider } from "@/components/ui/ComparisonSlider";
import { useProjects } from "@/hooks/use-projects";
import { useMaterials } from "@/hooks/use-materials";
import { useServices } from "@/hooks/use-services";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: projects } = useProjects();
  const { data: materials } = useMaterials();
  const { data: services } = useServices();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black">
      <Navbar />
      
      {/* === HERO SECTION === */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          {/* Using a high-quality abstract architectural image as placeholder for video */}
          {/* unsplash architectural abstract dark */}
          <img 
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-primary uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-medium">
              Redefining Opulence
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white mb-8 leading-tight">
              Designing Spaces <br />
              <span className="italic font-light opacity-90">Beyond Luxury</span>
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg mb-10 font-light leading-relaxed">
              We craft bespoke residential and commercial environments that embody elegance, sophistication, and timeless beauty.
            </p>
            
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block border border-white/30 bg-white/5 backdrop-blur-sm text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300"
            >
              View Portfolio
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* === INTRO / PHILOSOPHY === */}
      <section className="py-24 md:py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              title="The Art of Living" 
              subtitle="Our Philosophy" 
              centered={false} 
            />
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              True luxury is not just about expensive materials, but about the seamless orchestration of light, space, and texture. Our design philosophy is rooted in creating environments that evoke emotion and elevate the human experience.
            </p>
            <ul className="space-y-4 mb-10">
              {["Bespoke Furniture Design", "Global Material Sourcing", "Sustainable Luxury"].map((item) => (
                <li key={item} className="flex items-center text-white/80">
                  <span className="w-2 h-2 bg-primary rounded-full mr-4" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="text-primary border-b border-primary/30 pb-1 hover:text-white hover:border-white transition-all uppercase text-xs tracking-widest">
              Read Our Story
            </a>
          </div>
          <div className="relative">
             {/* unsplash minimal luxury detail */}
            <img 
              src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1000&auto=format&fit=crop" 
              alt="Design Detail" 
              className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-10 -left-10 bg-primary p-8 hidden md:block">
              <p className="text-4xl font-serif font-bold text-black mb-1">15+</p>
              <p className="text-black/80 text-sm uppercase tracking-wider">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* === PROJECTS SLIDER === */}
      <section id="projects" className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6">
          <SectionHeading title="Signature Projects" subtitle="Portfolio" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="group relative h-[500px] overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-primary text-xs uppercase tracking-widest mb-2">{project.category}</p>
                  <h3 className="text-2xl text-white font-serif mb-4">{project.title}</h3>
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <Link href={`/projects/${project.id}`} className="inline-flex items-center text-white text-xs uppercase tracking-widest hover:text-primary">
                      View Project <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )) || (
              // Empty state skeletons or text
               <div className="col-span-3 text-center text-white/30 py-20">Loading Portfolio...</div>
            )}
          </div>
        </div>
      </section>

      {/* === VIRTUAL WALKTHROUGH (Before/After) === */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <SectionHeading title="Transformation" subtitle="Virtual Walkthrough" centered />
          
          <div className="max-w-5xl mx-auto border border-white/10 p-2">
             {/* unsplash empty room construction */}
             {/* unsplash luxury finished room */}
            <ComparisonSlider 
              beforeImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop"
              afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop"
              beforeLabel="Bare Shell"
              afterLabel="Designed Reality"
            />
          </div>
        </div>
      </section>

      {/* === SERVICES === */}
      <section id="services" className="py-24 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeading title="Our Expertise" subtitle="Services" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services?.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 p-8 border border-white/5 hover:border-primary/50 transition-colors duration-500 group"
              >
                <div className="w-12 h-12 mb-6 text-primary/80 group-hover:text-primary transition-colors">
                  {/* Icon placeholder since we don't have dynamic icon rendering setup yet - simple circle */}
                  <Star className="w-full h-full" strokeWidth={1} />
                </div>
                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{service.description}</p>
                <span className="text-white/30 text-xs uppercase tracking-widest group-hover:text-white transition-colors flex items-center">
                  Explore <ArrowRight className="ml-2 w-3 h-3" />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === MATERIALS === */}
      <section id="materials" className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <SectionHeading title="Curated Materials" subtitle="The Collection" centered />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {materials?.map((material, idx) => (
              <motion.div
                key={material.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="aspect-square relative group overflow-hidden"
              >
                <img 
                  src={material.imageUrl} 
                  alt={material.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                  <p className="text-primary text-xs uppercase tracking-widest mb-1">{material.type}</p>
                  <h4 className="text-white font-serif text-lg">{material.name}</h4>
                  <p className="text-white/60 text-xs mt-2 italic">{material.origin}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === MAP / PRESENCE === */}
      <section className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading title="Pan-India Presence" subtitle="Locations" centered />
          <p className="text-white/50 max-w-2xl mx-auto mb-16">
            From the coastal luxury of Mumbai to the heritage estates of Rajasthan, our footprint spans across the nation's most prestigious pin codes.
          </p>
          
          {/* Simple Abstract Map Visualization */}
          <div className="relative max-w-4xl mx-auto aspect-[16/9] bg-[#0a0a0a] border border-white/10 rounded-lg flex items-center justify-center overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-20" 
                 style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
            />
            
            {/* Glowing Dots */}
            {[
              { top: '40%', left: '30%', label: 'Mumbai' },
              { top: '25%', left: '35%', label: 'Delhi' },
              { top: '60%', left: '45%', label: 'Bangalore' },
              { top: '55%', left: '35%', label: 'Pune' },
              { top: '45%', left: '60%', label: 'Kolkata' },
            ].map((loc, i) => (
              <motion.div
                key={i}
                className="absolute flex flex-col items-center"
                style={{ top: loc.top, left: loc.left }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="relative">
                  <div className="w-3 h-3 bg-primary rounded-full relative z-10" />
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75" />
                </div>
                <span className="mt-2 text-xs text-white/70 uppercase tracking-widest">{loc.label}</span>
              </motion.div>
            ))}
            
            <p className="absolute bottom-4 right-4 text-white/20 text-xs uppercase">Interactive Map Visualization</p>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
      <FloatingActions />
    </div>
  );
}
