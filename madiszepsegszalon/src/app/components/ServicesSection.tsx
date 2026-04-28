'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Service {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image?: string;
  imageAlt?: string;
  colSpan: number;
  rowSpan: number;
  dark?: boolean;
  accent?: boolean;
}

// BENTO GRID AUDIT:
// Array has 9 cards: Hair, Solarium, Nail Studio, Pedicure, Massage, Flabélos, Infra Trainer, Beauty, Relaxation
// Grid: grid-cols-4 desktop, grid-cols-2 mobile
// Row 1: [col-1+2: Hair cs-2 rs-2] [col-3: Solarium cs-1] [col-4: Nail Studio cs-1]
// Row 2: [col-1+2: Hair spans] [col-3: Pedicure cs-1] [col-4: Massage cs-1]
// Row 3: [col-1: Flabélos cs-1] [col-2: Infra Trainer cs-1] [col-3+4: Beauty cs-2]
// Row 4: [col-1+2+3+4: Relaxation cs-4]
// Placed 9/9 cards ✓

const services: Service[] = [
{
  id: 'hair',
  title: 'Fodrászat',
  subtitle: 'Vágás, festés, kezelés — tökéletes haj minden alkalomra',
  icon: 'ScissorsIcon',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac9b4250-1772076058340.png",
  imageAlt: 'Professional hairstylist working on client hair in elegant salon, warm champagne lighting',
  colSpan: 2,
  rowSpan: 2
},
{
  id: 'solarium',
  title: 'Szolárium',
  subtitle: 'Egész éves bronzbőr',
  icon: 'SunIcon',
  colSpan: 1,
  rowSpan: 1,
  accent: true
},
{
  id: 'nail',
  title: 'Műköröm',
  subtitle: 'Gél, zselé, nail art',
  icon: 'SparklesIcon',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c5fb5240-1772618591723.png",
  imageAlt: 'Elegant nail art with champagne and rose gold gel polish on well-manicured hands',
  colSpan: 1,
  rowSpan: 1
},
{
  id: 'pedicure',
  title: 'Pedikűr',
  subtitle: 'Gyógyászati & kozmetikai',
  icon: 'HeartIcon',
  colSpan: 1,
  rowSpan: 1
},
{
  id: 'massage',
  title: 'Massázs',
  subtitle: 'Relaxáló & gyógyászati',
  icon: 'HandRaisedIcon',
  colSpan: 1,
  rowSpan: 1,
  dark: true
},
{
  id: 'flabelos',
  title: 'Flabélos',
  subtitle: 'Testformálás vibrációval',
  icon: 'BoltIcon',
  colSpan: 1,
  rowSpan: 1,
  accent: true
},
{
  id: 'infratrainer',
  title: 'Infra Trainer',
  subtitle: 'Infravörös testedzés',
  icon: 'FireIcon',
  colSpan: 1,
  rowSpan: 1
},
{
  id: 'beauty',
  title: 'Kozmetika',
  subtitle: 'Arckezelések, tisztítás, bőrápolás — ragyogó eredmények',
  icon: 'FaceSmileIcon',
  image: "https://images.unsplash.com/photo-1683917335316-ddb0d64f7568",
  imageAlt: 'Facial beauty treatment in spa setting, client relaxing with white towel, soft lighting',
  colSpan: 2,
  rowSpan: 1
},
{
  id: 'relaxation',
  title: 'Relaxációs Csomagok',
  subtitle: 'Komplex szépségápolás — töltsd fel magad teljesen',
  icon: 'StarIcon',
  colSpan: 4,
  rowSpan: 1,
  dark: true
}];


function ServiceCard({ service }: {service: Service;}) {
  const colClass = service.colSpan === 2 ? 'col-span-2' : service.colSpan === 4 ? 'col-span-2 sm:col-span-4' : 'col-span-1';
  const rowClass = service.rowSpan === 2 ? 'row-span-2' : '';

  const bgStyle = service.dark ?
  { background: 'linear-gradient(135deg, #2C1A0E 0%, #4A2C1A 100%)' } :
  service.accent ?
  { background: 'linear-gradient(135deg, #C9956A 0%, #E8C4B0 100%)' } :
  { background: 'var(--card)' };

  const textColor = service.dark || service.accent ? 'text-white' : 'text-deep-brown';
  const subtitleColor = service.dark ? 'text-champagne-light/80' : service.accent ? 'text-white/80' : 'text-mid-brown';

  return (
    <div
      className={`${colClass} ${rowClass} group relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl`}
      style={{ ...bgStyle, minHeight: service.rowSpan === 2 ? '280px' : service.colSpan === 4 ? '120px' : '140px' }}>

      {/* Background image */}
      {service.image &&
      <div className="absolute inset-0">
          <AppImage
          src={service.image}
          alt={service.imageAlt || service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
        </div>
      }

      <div className={`relative z-10 p-5 h-full flex flex-col ${service.rowSpan === 2 ? 'justify-end' : service.colSpan === 4 ? 'flex-row items-center justify-between' : 'justify-between'}`}>
        {service.colSpan === 4 ?
        <>
            <div>
              <h3 className={`font-display font-semibold text-xl md:text-2xl ${textColor}`}>{service.title}</h3>
              <p className={`text-sm mt-1 ${subtitleColor}`}>{service.subtitle}</p>
            </div>
            <a href="#contact" className="flex items-center gap-2 text-sm font-semibold text-white bg-champagne/80 hover:bg-champagne px-5 py-2.5 rounded-full transition-all whitespace-nowrap">
              <Icon name="CalendarDaysIcon" size={15} variant="outline" />
              Foglalás
            </a>
          </> :

        <>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${service.dark ? 'bg-white/10' : service.accent ? 'bg-white/25' : service.image ? 'bg-white/20' : 'bg-champagne/15'}`}>
              <Icon
              name={service.icon as any}
              size={18}
              variant="outline"
              className={service.dark || service.accent || service.image ? 'text-white' : 'text-champagne'} />

            </div>
            <div>
              <h3 className={`font-display font-semibold text-lg leading-tight ${textColor}`}>{service.title}</h3>
              <p className={`text-xs mt-1 leading-relaxed ${subtitleColor}`}>{service.subtitle}</p>
            </div>
          </>
        }
      </div>

      {/* Hover shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)' }} />
    </div>);

}

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-24" style={{ background: 'var(--secondary)' }}>
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span className="section-label mb-3">Szolgáltatásaink</span>
            <h2 className="font-display font-semibold text-deep-brown" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Minden, amire<br />
              <span className="text-champagne italic">szükséged van</span>
            </h2>
          </div>
          <p className="text-mid-brown font-light max-w-sm text-sm leading-relaxed md:text-right">
            9 prémium szolgáltatás egy helyen — Budapest X. kerületében, barátságos légkörben.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 reveal reveal-delay-1">
          {services.map((service) =>
          <ServiceCard key={service.id} service={service} />
          )}
        </div>
      </div>
    </section>);

}