import { Globe, PlaneTakeoff, Diamond } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full relative overflow-hidden border-t border-outline-variant/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-5 md:px-20 py-20 max-w-[1440px] mx-auto relative z-10">
        {/* Brand Column */}
        <div className="col-span-1 flex flex-col gap-6">
          <span className="font-montserrat text-2xl font-bold text-primary tracking-widest italic uppercase">
            TOURIUM
          </span>
          <p className="font-inter text-sm text-on-surface-variant opacity-70 leading-relaxed max-w-xs">
            Pioneering the next era of ultra-luxury terrestrial and exo-atmospheric travel.
          </p>
          <div className="flex gap-6 mt-8">
            <Globe className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
            <PlaneTakeoff className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
            <Diamond className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="col-span-1 flex flex-col gap-4 md:ml-auto">
          <h4 className="font-inter text-[10px] font-bold text-on-surface tracking-[0.2em] uppercase mb-2">Ecosystem</h4>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Global Fleet</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Residences</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Private Charters</a>
        </div>

        {/* Links Column 2 */}
        <div className="col-span-1 flex flex-col gap-4 md:ml-auto">
          <h4 className="font-inter text-[10px] font-bold text-on-surface tracking-[0.2em] uppercase mb-2">Corporate</h4>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Press Kit</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Careers</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Investors</a>
        </div>

        {/* Links Column 3 */}
        <div className="col-span-1 flex flex-col gap-4 md:ml-auto">
          <h4 className="font-inter text-[10px] font-bold text-on-surface tracking-[0.2em] uppercase mb-2">Legal</h4>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Privacy Policy</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Terms of Service</a>
          <a className="font-inter text-sm text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity duration-300" href="#">Carbon Offset</a>
        </div>

        {/* Copyright */}
        <div className="col-span-1 md:col-span-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-inter text-[10px] text-on-surface-variant opacity-50 tracking-[0.1em] uppercase">
            © 2024 TOURIUM INTERSTELLAR. ALL RIGHTS RESERVED.
          </span>
          <span className="font-inter text-[10px] text-on-surface-variant opacity-50 uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary block" /> Systems Nominal
          </span>
        </div>
      </div>
    </footer>
  );
}
