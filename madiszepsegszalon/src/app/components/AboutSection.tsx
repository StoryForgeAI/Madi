import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stats = [
{ value: '9+', label: 'Év tapasztalat' },
{ value: '121', label: 'Google vélemény' },
{ value: '4.8★', label: 'Átlagos értékelés' },
{ value: '9', label: 'Szolgáltatás' }];


const whyUs = [
{ icon: 'UserGroupIcon', title: 'Szakképzett csapat', desc: 'Tapasztalt, folyamatosan képzett szakemberek minden területen.' },
{ icon: 'FaceSmileIcon', title: 'Barátságos légkör', desc: 'Közvetlen, figyelmes személyzet — érezd magad otthon nálunk.' },
{ icon: 'ShieldCheckIcon', title: 'Prémium termékek', desc: 'Kizárólag kiváló minőségű, bevált márkákat használunk.' },
{ icon: 'SparklesIcon', title: 'Széles kínálat', desc: 'Fodrászattól a testformálásig — mindent megtalálsz nálunk.' },
{ icon: 'StarIcon', title: 'Kiváló hírnév', desc: '4.8 csillagos értékelés 121 valódi vendég visszajelzése alapján.' },
{ icon: 'HeartIcon', title: 'Relaxáló környezet', desc: 'Modern, stílusos belső tér, ahol valóban feltöltekezni jössz.' }];


export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        {/* Story split */}
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center mb-20 md:mb-24">
          {/* Image side */}
          <div className="relative h-[420px] lg:h-[520px] reveal">
            {/* Main image */}
            <div className="mask-arch overflow-hidden w-full h-full shadow-2xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1cea2535a-1772734638319.png"
                alt="Modern beauty salon interior with warm champagne lighting, styled chairs, and elegant decor"
                fill
                className="object-cover" />

            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 glass-card rounded-2xl p-5 shadow-xl z-10 hidden sm:block">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) =>
                <div key={s.label} className="text-center">
                    <p className="font-display font-bold text-champagne text-xl leading-none">{s.value}</p>
                    <p className="text-xs text-mid-brown mt-1 leading-tight">{s.label}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-7 reveal reveal-delay-2">
            <div>
              <span className="section-label mb-3">Rólunk</span>
              <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', lineHeight: 1.1 }}>
                Ahol a szépség<br />
                <span className="text-champagne italic">otthonra talál</span>
              </h2>
            </div>
            <div className="space-y-4 text-mid-brown font-light leading-relaxed text-base">
              <p>
                A <strong className="font-semibold text-deep-brown">Mádi Szépségszalon</strong> Budapest X. kerületének szívében egy olyan hely, ahol a vendégek igazán feltöltődhetnek, kipihenhetik magukat, és szebben távoznak, mint ahogy megérkeztek.
              </p>
              <p>
                Barátságos szakembereink, stílusos belső terünk, személyre szabott kezeléseink és az évek során megszerzett tapasztalatunk garantálja, hogy minden látogatás egyedi élménnyé váljon.
              </p>
              <p>
                Legyen szó hajvágásról, műkörömről, masszázsról vagy testformálásról — nálunk minden igényre találsz megoldást.
              </p>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a href="tel:+36308597515" className="btn-primary">
                <Icon name="PhoneIcon" size={16} variant="outline" />
                Hívj minket
              </a>
              <a href="#services" className="flex items-center gap-1.5 text-sm font-semibold text-champagne hover:text-champagne-dark transition-colors border-b border-champagne/40 hover:border-champagne pb-0.5">
                Szolgáltatások
                <Icon name="ArrowRightIcon" size={14} variant="outline" />
              </a>
            </div>
          </div>
        </div>

        {/* Why choose us */}
        <div className="reveal">
          <div className="text-center mb-10">
            <span className="section-label mb-3 justify-center">Miért minket válassz?</span>
            <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
              A különbség, amit <span className="text-champagne italic">érezni fogsz</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((item, i) =>
            <div
              key={item.title}
              className="group glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 80}ms` }}>

                <div className="w-11 h-11 rounded-xl bg-champagne/12 flex items-center justify-center mb-4 group-hover:bg-champagne/20 transition-colors">
                  <Icon name={item.icon as any} size={21} variant="outline" className="text-champagne" />
                </div>
                <h3 className="font-display font-semibold text-deep-brown text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-mid-brown font-light leading-relaxed">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}