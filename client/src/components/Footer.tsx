import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-bold tracking-tighter text-white">
                R3 <span className="text-primary italic">INTERIOR FARM</span> & <span className="text-primary italic">BUILDER</span>
              </span>
            </Link>
            <p className="text-white/50 max-w-md leading-relaxed">
              We create spaces that transcend the ordinary. Merging artistic vision with architectural precision to craft ultra-luxury environments for the discerning few.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Portfolio', 'Services', 'Materials', 'About Us', 'Contact', 'Admin Portal'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Admin Portal' ? '/admin' : '#'}>
                    <a className="text-white/60 hover:text-primary transition-colors cursor-pointer">
                      {item}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Connect</h4>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300 rounded-full"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-white/40 text-sm">Subscribe to our newsletter</p>
              <div className="flex mt-2 border-b border-white/20 pb-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/20"
                />
                <button className="text-primary uppercase text-xs font-bold">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-white/30 text-sm">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} R3 Interior Farm & Builder. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
