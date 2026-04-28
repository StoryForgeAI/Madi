'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface GalleryItem {
  src: string;
  alt: string;
  label: string;
  tall?: boolean;
  wide?: boolean;
}

const galleryItems: GalleryItem[] = [
{
  src: "https://images.unsplash.com/photo-1729101966874-23db070c62a9",
  alt: 'Elegant salon interior with warm champagne lighting and professional styling stations',
  label: 'Szalon belső',
  tall: true
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_190d6bb3e-1773114894716.png",
  alt: 'Professional nail art with rose gold and champagne gel polish, intricate design',
  label: 'Műköröm'
},
{
  src: "https://images.unsplash.com/photo-1616604602676-9b36b3c46c18",
  alt: 'Hairstylist working on client with professional tools in modern salon',
  label: 'Fodrászat'
},
{
  src: "https://images.unsplash.com/photo-1684014286330-ddbeb4a40c92",
  alt: 'Relaxing facial beauty treatment, client with white towel in spa setting',
  label: 'Kozmetika',
  tall: true
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_16cde2f4e-1776860644102.png",
  alt: 'Luxury massage room with warm lighting, white linens, and candles',
  label: 'Massázs'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_15fcfcc61-1772182273229.png",
  alt: 'Happy client smiling after hair styling service in modern salon',
  label: 'Elégedett vendég'
},
{
  src: "https://images.unsplash.com/photo-1734524566551-5a0c4c104168",
  alt: 'Close-up of elegant manicure with champagne color nail polish on well-groomed hands',
  label: 'Pedikűr',
  wide: true
}];


export default function GallerySection() {
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12 reveal">
          <span className="section-label mb-3 justify-center">Galéria</span>
          <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Munkáink <span className="text-champagne italic">közelről</span>
          </h2>
          <p className="text-mid-brown font-light mt-3 max-w-md mx-auto text-sm">
            Pillantson be a Mádi Szépségszalon világába — ahol minden részlet számít.
          </p>
        </div>

        {/* Gallery grid — asymmetric */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 reveal reveal-delay-1">
          {galleryItems.map((item, i) =>
          <div
            key={i}
            className={`group relative overflow-hidden rounded-2xl cursor-pointer
                ${item.tall ? 'row-span-2' : ''}
                ${item.wide ? 'col-span-2 md:col-span-1' : ''}
              `}
            style={{ minHeight: item.tall ? '300px' : '180px' }}
            onClick={() => setLightbox(item)}>

              <AppImage
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-108"
              sizes="(max-width: 768px) 50vw, 33vw" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white text-sm font-semibold">{item.label}</span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full glass-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon name="MagnifyingGlassPlusIcon" size={14} variant="outline" className="text-white" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox &&
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.9)' }}
        onClick={() => setLightbox(null)}>

          <button
          className="absolute top-5 right-5 w-10 h-10 rounded-full glass-dark flex items-center justify-center text-white"
          onClick={() => setLightbox(null)}>

            <Icon name="XMarkIcon" size={20} variant="outline" />
          </button>
          <div className="relative max-w-3xl w-full max-h-[80vh] rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <img
            src={lightbox.src.replace('w=600', 'w=1200')}
            alt={lightbox.alt}
            className="w-full h-full object-contain"
            style={{ maxHeight: '80vh' }} />

            <div className="absolute bottom-0 left-0 right-0 p-4 glass-dark">
              <span className="text-white font-semibold text-sm">{lightbox.label}</span>
            </div>
          </div>
        </div>
      }
    </section>);

}