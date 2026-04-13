import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import ScrollRevealStatement from './components/ScrollRevealStatement';
import ZigzagSection from './components/ZigzagSection';
import CtaSection from './components/CtaSection';

const ZIGZAG_DATA = [
{
  id: 'veterans',
  reverse: false,
  background: 'sand' as const,
  testimonial: {
    quote:
    '"Dad never talked much about his time in service, but he was proud of it. When the honor guard folded that flag and presented it to Mom, something in the room changed. The care they took with every motion — it meant everything to us."',
    name: 'Marcus Thompson',
    relation: 'Son of Corporal Raymond Thompson, U.S. Army',
    detail:
    'Raymond\'s memorial service featured full military honors at Arlington National Cemetery, including the honor guard detail, rifle volley, and the playing of Taps. The Heritage team coordinated directly with the Army Casualty Office to ensure every protocol was observed.'
  },
  service: {
    tag: 'Veteran Services',
    title: 'Dignified Honors for Those Who Wore the Uniform',
    description:
    'Our veteran services team works directly with military liaisons to arrange every element of an honorable farewell — from honor guard coordination to burial benefits and memorial certificates that honor your loved one\'s commitment to country.',
    features: [
    'Full military honors coordination',
    'VA benefits navigation assistance',
    'Honor guard and chaplain arrangements',
    'Flag presentation ceremonies',
    'National and state cemetery placement'],

    image:
    "https://images.unsplash.com/photo-1527543440697-e03e4c35700b",
    imageAlt:
    'Folded American flag presented with precision and care during a formal military ceremony'
  },
  showCta: false
},
{
  id: 'memorials',
  reverse: true,
  background: 'alt' as const,
  testimonial: {
    quote:
    '"Grandmother kept every photo, every newspaper clipping, every letter. Heritage helped us tell her story properly — the program became a keepsake people took home and framed. It felt like we\'d given her the tribute she deserved."',
    name: 'Aisha Williams',
    relation: 'Granddaughter of Eleanor Williams',
    detail:
    'Eleanor\'s celebration of life included a custom-designed 24-page memorial book featuring restored family photographs, her favorite hymns, and written tributes from three generations. The Heritage design team worked closely with the family for two weeks to perfect every detail.'
  },
  service: {
    tag: 'Memorial Design',
    title: 'Heirloom-Quality Programs That Preserve Every Memory',
    description:
    'Our creative team crafts memorial publications that families treasure for generations. From photo restoration to custom typography, every element is designed to honor a unique life story with artistry and care.',
    features: [
    'Custom layout and typography design',
    'Photo restoration and archival printing',
    'Hymns, readings, and tribute integration',
    'Premium paper stocks and binding options',
    'Digital sharing versions included'],

    image:
    "https://images.unsplash.com/photo-1560800605-36b230f2f4bd",
    imageAlt:
    'Elegant memorial program featuring thoughtful design and family photographs'
  },
  showCta: true
},
{
  id: 'gatherings',
  reverse: false,
  background: 'white' as const,
  testimonial: {
    quote:
    '"After the service, nobody wanted to leave. The gathering space Heritage arranged had Uncle\'s jazz records playing, his favorite coconut cake on the table, and photos from every chapter of his life. It was the healing we all needed."',
    name: 'David Chen',
    relation: 'Nephew of Dr. Robert Chen',
    detail:
    'Dr. Chen\'s memorial gathering brought together 120 colleagues, patients, and family members. Heritage coordinated a private venue, curated a playlist of his beloved jazz collection, and worked with a local bakery to recreate his mother\'s famous coconut cake recipe.'
  },
  service: {
    tag: 'Memorial Gatherings',
    title: 'Spaces Where Memories Are Shared and Comfort Is Found',
    description:
    'The time spent together after a service matters deeply. We arrange welcoming gathering spaces where stories are exchanged, connections are renewed, and the healing process quietly begins among family and friends.',
    features: [
    'Private venue selection and coordination',
    'Personalized ambiance and décor',
    'Catering partnerships and menu planning',
    'Audio/visual for photos and music',
    'Complete day-of event management'],

    image:
    "https://images.unsplash.com/photo-1731481382640-4859340396a7",
    imageAlt:
    'Warm gathering space with family photos and meaningful personal touches'
  },
  showCta: true
}];


export default function HomePage() {
  return (
    <main className="bg-sand">
      <Header />

      {/* Hero */}
      <HeroSection />

      {/* Trust Marquee Bar */}
      <TrustBar />

      {/* Zigzag Testimonial Mosaic */}
      {ZIGZAG_DATA.map((section) =>
      <ZigzagSection key={section.id} {...section} />
      )}

      {/* Scroll Reveal Statement */}
      <ScrollRevealStatement />

      {/* Final CTA + Family Guide */}
      <CtaSection />

      <Footer />
    </main>);

}