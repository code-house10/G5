"use client";
import dynamic from 'next/dynamic';
import Preloader from '@/components/common/Preloader';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ScrollTop from '@/components/common/ScrollTop';
import About from '@/components/home/About';
import Portfolio from '@/components/home/Portfolio';
import Blog from '@/components/home/Blog';
import CTA from '@/components/home/CTA';

// Dynamic imports for components using react-slick (SSR disabled)
const AOSInit = dynamic(() => import('@/components/common/AOSInit'), { ssr: false });
const Hero = dynamic(() => import('@/components/home/Hero'), { ssr: false });
const Services = dynamic(() => import('@/components/home/Services'), { ssr: false });
const Testimonials = dynamic(() => import('@/components/home/Testimonials'), { ssr: false });
const FAQ = dynamic(() => import('@/components/home/FAQ'), { ssr: false });
const Contact = dynamic(() => import('@/components/home/Contact'), { ssr: false });

export default function Home() {
  return (
    <>
      <Preloader />
      <AOSInit />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Contact />
        <Blog />
        <CTA />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
