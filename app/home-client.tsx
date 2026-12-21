// Copyright 2025 Poiema Ministries. All Rights Reserved.

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CoreValue } from './common/types/models';

const GALLERY_IMAGES: string[] = [
  '/imgs/gallery-1.webp',
  '/imgs/gallery-2.webp',
  '/imgs/gallery-3.webp',
  '/imgs/gallery-4.webp',
  '/imgs/gallery-5.webp',
];

const DEFAULT_HERO_IMAGE = '/imgs/home-banner.jpg';

// Simple line icons for the core value cards, cycled by position.
const VALUE_ICONS: React.ReactNode[] = [
  // Heart
  <path
    key='heart'
    d='M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 6.9 5.6 5 8 5c1.7 0 3.2.9 4 2.3C12.8 5.9 14.3 5 16 5c2.4 0 4.5 1.9 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z'
  />,
  // Open book
  <path
    key='book'
    d='M12 6c-1.8-1.4-4-2-7.5-2v14c3.5 0 5.7.6 7.5 2 1.8-1.4 4-2 7.5-2V4c-3.5 0-5.7.6-7.5 2Zm0 0v14'
  />,
  // People
  <path
    key='people'
    d='M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6.5 9c.6-3.2 2.8-5 6.5-5s5.9 1.8 6.5 5M16 4.6a3.5 3.5 0 0 1 0 6.8M18.6 15.4c1.6.8 2.6 2.3 2.9 4.6'
  />,
  // Gift / giving hands
  <path
    key='gift'
    d='M4 11h16v9H4zM12 11v9M3 7.5h18V11H3zM12 7.5C10 7.5 8.5 6.4 8.5 5 8.5 3.6 9.6 2.8 10.7 3.2 12 3.7 12 7.5 12 7.5Zm0 0c2 0 3.5-1.1 3.5-2.5 0-1.4-1.1-2.2-2.2-1.8C12 3.7 12 7.5 12 7.5Z'
  />,
  // Globe
  <path
    key='globe'
    d='M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z'
  />,
  // Sprout / growth
  <path
    key='sprout'
    d='M12 21v-8M12 13c0-3.5-2.8-6-7-6 0 4.2 2.5 6.5 7 6Zm0-2.5c0-3.5 2.8-6 7-6 0 4.2-2.5 6.5-7 6Z'
  />,
];

function firstSentence(text: string): string {
  const match = text.match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : text;
}

interface HomeClientProps {
  coreValues: CoreValue[];
  heroImageSrc?: string;
  heroImagePosition?: string;
}

export default function HomeClient({
  coreValues,
  heroImageSrc,
  heroImagePosition,
}: HomeClientProps) {
  return (
    <div className='relative w-full'>
      {/* Hero - full-screen welcome photo, short definition */}
      <div className='relative w-full h-[92svh] min-h-[560px] flex items-center justify-center overflow-hidden -mt-[140px] pt-[140px]'>
        <Image
          src={heroImageSrc || DEFAULT_HERO_IMAGE}
          alt='Poiema Ministries'
          fill
          className='object-cover'
          style={{ objectPosition: heroImagePosition || 'center' }}
          priority
          quality={85}
          sizes='100vw'
        />
        <div className='absolute inset-0 bg-black/40 z-0'></div>

        {/* Full definition sits in the sky, above everyone's heads */}
        <div className='absolute inset-x-0 top-[20%] sm:top-[23%] z-20 flex flex-col items-center text-center text-white px-6'>
          <p className='text-xl sm:text-2xl font-semibold leading-snug [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'>
            poiema
          </p>
          <p className='mt-1 text-sm sm:text-base italic leading-snug [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'>
            poy&apos;-eh-mah
          </p>
          <p className='mt-2 text-sm sm:text-base leading-snug [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'>
            Greek word for workmanship or masterpiece
          </p>
          <p className='mt-2 text-sm sm:text-base leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'>
            I. that which has been made
            <br />
            II. a work
            <br />
            A. of the works of God as a creator
          </p>
        </div>

        <p className='absolute inset-x-0 bottom-8 sm:bottom-10 z-20 px-6 text-center text-lg sm:text-xl font-semibold leading-relaxed text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'>
          Know Jesus and make him known as poiema.
        </p>
      </div>

      {/* Mission / Welcome - one headline, one short paragraph */}
      <section className='w-full bg-background px-6 py-14 sm:py-20'>
        <div className='max-w-5xl mx-auto'>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-primary-black leading-tight max-w-3xl'>
          Welcome to Poiema Ministries
        </h2>
        <p className='mt-6 text-base sm:text-lg text-primary-black/85 leading-relaxed max-w-2xl'>
          We&apos;re all about loving God wholeheartedly and serving everyone
          as Jesus came to serve us. We trust Jesus without compromise and
          strive to continually awaken and equip disciples of Christ wherever
          we go.
        </p>
        </div>
      </section>

      {/* Core Values - icon cards, one short line each */}
      {coreValues.length > 0 && (
        <section className='w-full bg-background px-6 pb-14 sm:pb-20'>
          <div className='max-w-5xl mx-auto'>
          <h2 className='text-2xl sm:text-3xl font-semibold tracking-tight text-primary-black mb-10'>
            Our core values
          </h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10'>
            {coreValues.map((value: CoreValue & { _id?: string }, idx) => (
              <div
                key={value._id || value.title}
                className='border-t border-primary-black/15 pt-6'
              >
                <div className='text-brand-gold mb-4'>
                  <svg
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className='w-7 h-7'
                    aria-hidden='true'
                  >
                    {VALUE_ICONS[idx % VALUE_ICONS.length]}
                  </svg>
                </div>
                <h3 className='text-lg sm:text-xl font-semibold text-primary-black leading-snug'>
                  {value.title}
                </h3>
                <p className='mt-2 text-base text-primary-black/80 leading-relaxed max-w-xs'>
                  {firstSentence(value.description)}
                </p>
              </div>
            ))}
          </div>
          </div>
        </section>
      )}

      {/* Rotating photo gallery */}
      <div className='w-full overflow-hidden pb-14 sm:pb-20'>
        <div className='relative w-full overflow-hidden'>
          <div className='flex animate-infinite-slide gap-4 sm:gap-6'>
            {GALLERY_IMAGES.map((imageSrc, idx) => (
              <div
                key={`gallery-1-${idx}`}
                className='relative flex-shrink-0 w-[calc(100vw-2rem)] sm:w-[calc((100vw-6rem)/3)]'
              >
                <div className='relative w-full h-64 sm:h-auto sm:aspect-[4/3] overflow-hidden rounded-[4px]'>
                  <Image
                    src={imageSrc}
                    alt='Poiema Ministries community'
                    fill
                    className='object-cover'
                    loading='lazy'
                    quality={90}
                    sizes='(max-width: 639px) 100vw, 33vw'
                  />
                </div>
              </div>
            ))}
            {GALLERY_IMAGES.map((imageSrc, idx) => (
              <div
                key={`gallery-2-${idx}`}
                aria-hidden='true'
                className='relative flex-shrink-0 w-[calc(100vw-2rem)] sm:w-[calc((100vw-6rem)/3)]'
              >
                <div className='relative w-full h-64 sm:h-auto sm:aspect-[4/3] overflow-hidden rounded-[4px]'>
                  <Image
                    src={imageSrc}
                    alt=''
                    fill
                    className='object-cover'
                    loading='lazy'
                    quality={90}
                    sizes='(max-width: 639px) 100vw, 33vw'
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom call to action - times and address stay on Visit */}
      <section className='w-full bg-secondary px-6 py-14 sm:py-20'>
        <div className='max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8'>
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-primary-black'>
          Join us this Sunday
        </h2>
        <div className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
          <Link
            href='/plan-your-visit'
            className='inline-flex items-center justify-center min-h-[48px] px-7 rounded-[4px] bg-primary-black text-white text-base font-semibold whitespace-nowrap hover:bg-primary-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-black'
          >
            Plan Your Visit
          </Link>
          <Link
            href='/bulletins'
            className='inline-flex items-center justify-center min-h-[48px] px-7 rounded-[4px] border border-primary-black text-primary-black text-base font-semibold whitespace-nowrap hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-black'
          >
            This Sunday&apos;s Bulletin
          </Link>
        </div>
        </div>
      </section>
    </div>
  );
}
