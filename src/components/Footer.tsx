import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickLinks: { name: string; path?: string; id?: string }[] = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Products', path: '/products' },
    { name: 'Our Projects', path: '/projects' },
    { name: 'Our Gallery', path: '/gallery' },
    { name: 'Sustainability', id: 'impact' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const servicesLinks: { name: string; path?: string; id?: string }[] = [
    { name: 'Comprehensive EPC', path: '/services' },
    { name: 'Installation & Commissioning', path: '/services' },
    { name: 'Project Management', path: '/services' },
    { name: 'Operation & Maintenance', path: '/services' },
    { name: 'Solar Solutions', path: '/services' },
  ];

  return (
    <footer className="py-8 bg-grey-900 text-white relative overflow-hidden noise-overlay aurora-bg">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 translate-x-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-16 gap-y-12 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => navigate('/')}
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center overflow-hidden p-2 shadow-2xl shadow-white/5 group-hover:scale-110 transition-transform duration-500">
                <img 
                  src="/logo.png" 
                  alt="RJ Sunsol" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-black text-xl tracking-tighter block leading-none">RJ SUNSOL</span>
                <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em]">Green Energy</span>
              </div>
            </div>
            <p className="text-grey-400 leading-relaxed text-xs font-medium max-w-xs">
              Leading the global transition to sustainable energy through precision engineering and lifecycle-focused solar solutions.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: 'Facebook', href: 'https://facebook.com/rjsunsol', color: 'hover:bg-[#1877F2]' },
                { Icon: Twitter, label: 'Twitter', href: 'https://twitter.com/rjsunsol', color: 'hover:bg-[#1DA1F2]' },
                { Icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/rjsunsol', color: 'hover:bg-[#0A66C2]' },
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com/rjsunsol', color: 'hover:bg-[#E4405F]' }
              ].map(({ Icon, label, href, color }, i) => (
                <a 
                  key={i} 
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label} 
                  className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-all duration-500 border border-white/5 hover:border-transparent group shadow-lg hover:-translate-y-1 ${color}`}
                >
                  <Icon className="w-5 h-5 text-white group-hover:scale-125 transition-all duration-500" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-black mb-6 relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-6 h-[2px] bg-primary rounded-full transition-all group-hover:w-10" />
            </h4>
            <ul className="space-y-4 text-grey-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => link.path ? navigate(link.path) : scrollToSection({ preventDefault: () => {} } as any, link.id!)} 
                    className="hover:text-primary hover:translate-x-2 inline-flex items-center gap-2 transition-all duration-300 font-medium group text-sm text-left"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-black mb-6 relative">
              Our Services
              <div className="absolute -bottom-2 left-0 w-6 h-[2px] bg-primary rounded-full" />
            </h4>
            <ul className="space-y-4 text-grey-400">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => link.path ? navigate(link.path) : scrollToSection({ preventDefault: () => {} } as any, link.id!)} 
                    className="hover:text-primary hover:translate-x-2 inline-flex items-center gap-2 transition-all duration-300 font-medium group text-sm text-left"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="text-base font-black mb-6 relative text-primary">
              Global Presence
              <div className="absolute -bottom-2 left-0 w-6 h-[2px] bg-primary rounded-full" />
            </h4>
            <ul className="space-y-4 text-grey-400">
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-medium leading-relaxed">
                  123 Solar Plaza, Energy District, <br />
                  Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-black group hover:text-white transition-colors cursor-pointer">+91 123 456 7890</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-black group hover:text-white transition-colors cursor-pointer">info@rjsunsol.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-grey-500 font-medium text-xs">© 2026 RJ Sunsol Green Energy. Engineered for the Planet.</p>
          <div className="flex gap-8 text-xs font-bold">
            <a href="#top" onClick={(e) => scrollToSection(e, 'top')} className="text-grey-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#top" onClick={(e) => scrollToSection(e, 'top')} className="text-grey-400 hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
