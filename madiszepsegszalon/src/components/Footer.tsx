import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';


export default function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-10">
          {/* Brand side */}
          <div className="space-y-4 max-w-xs">
            <div className="flex items-center gap-2.5">
              <AppLogo size={36} />
              <span className="font-display font-semibold text-lg text-deep-brown">
                Mádi<span className="text-champagne"> Szépségszalon</span>
              </span>
            </div>
            <p className="text-sm text-mid-brown leading-relaxed font-light">
              Modern szépségszalon Budapest szívében. Prémium szépségápolás, barátságos személyzet.
            </p>
            <div className="flex items-center gap-1.5">
              {[1,2,3,4,5]?.map((s) => (
                <svg key={s} className="w-4 h-4 star-filled" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
              <span className="text-xs font-semibold text-champagne ml-1">4.8 / 5</span>
              <span className="text-xs text-mid-brown">(121 vélemény)</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-16 text-sm">
            <div className="flex flex-col gap-3">
              <span className="font-semibold text-deep-brown text-xs uppercase tracking-widest">Navigáció</span>
              {[
                { label: 'Szolgáltatások', href: '#services' },
                { label: 'Rólunk', href: '#about' },
                { label: 'Galéria', href: '#gallery' },
                { label: 'Vélemények', href: '#reviews' },
              ]?.map((l) => (
                <a key={l?.href} href={l?.href} className="text-mid-brown hover:text-champagne transition-colors font-medium">
                  {l?.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-semibold text-deep-brown text-xs uppercase tracking-widest">Elérhetőség</span>
              <a href="tel:+36308597515" className="text-mid-brown hover:text-champagne transition-colors font-medium flex items-center gap-1.5">
                <Icon name="PhoneIcon" size={14} variant="outline" />
                +36 30 859 7515
              </a>
              <a href="https://facebook.com/madiszalon" target="_blank" rel="noopener noreferrer" className="text-mid-brown hover:text-champagne transition-colors font-medium">
                Facebook
              </a>
              <span className="text-mid-brown text-xs">Mádi u. 175, 1108 Budapest</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-mid-brown">
          <p>© 2025 Mádi Szépségszalon. Minden jog fenntartva.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-champagne transition-colors">Adatvédelem</a>
            <a href="#" className="hover:text-champagne transition-colors">ÁSZF</a>
          </div>
        </div>
      </div>
    </footer>
  );
}