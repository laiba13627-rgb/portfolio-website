'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NetworkAnimation from './components/NetworkAnimation';
import Loader from './components/Loader';
import Accordion from './components/Accordion';

const LINE1 = "Hi! I'm Laiba";
const LINE2 = "I'm Frontend Developer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [cursor, setCursor] = useState(true);
  const repeatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) return;
    function runTyping() {
      setLine1('');
      setLine2('');
      let i = 0;
      const id1 = setInterval(() => {
        if (i <= LINE1.length) {
          setLine1(LINE1.slice(0, i));
          i++;
        } else {
          clearInterval(id1);
          let j = 0;
          const id2 = setInterval(() => {
            if (j <= LINE2.length) {
              setLine2(LINE2.slice(0, j));
              j++;
            } else {
              clearInterval(id2);
              repeatTimeoutRef.current = setTimeout(runTyping, 3000);
            }
          }, 80);
        }
      }, 120);
    }
    runTyping();
    return () => {
      if (repeatTimeoutRef.current) clearTimeout(repeatTimeoutRef.current);
    };
  }, [loading]);

  useEffect(() => {
    const id = setInterval(() => setCursor((c) => !c), 530);
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="relative min-h-screen bg-gray-900 overflow-hidden">
      {/* Glass animation - behind everything (moving lines + blur) */}
      <div className="absolute inset-0 pointer-events-none z-[0] overflow-hidden" aria-hidden>
        {/* Horizontal moving lines - purple/pink/gray */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 w-[200%] h-px animate-line-x opacity-30"
            style={{
              top: `${18 + i * 16}%`,
              background: i % 3 === 0 ? 'linear-gradient(90deg, transparent, #a855f7, #ec4899, transparent)' : i % 3 === 1 ? 'linear-gradient(90deg, transparent, #6b21a8, #a855f7, transparent)' : 'linear-gradient(90deg, transparent, #ec4899, #a855f7, transparent)',
              animationDelay: `${-i * 3}s`,
            }}
          />
        ))}
        {/* Vertical moving lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={`v-${i}`}
            className="absolute top-0 w-px h-[200%] animate-line-y opacity-25"
            style={{
              left: `${15 + i * 18}%`,
              background: i % 2 === 0 ? 'linear-gradient(180deg, transparent, #a855f7, #ec4899, transparent)' : 'linear-gradient(180deg, transparent, #ec4899, #6b21a8, transparent)',
              animationDelay: `${-i * 4}s`,
            }}
          />
        ))}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gray-900/30 animate-glass-pulse" />
        <div className="absolute inset-0 backdrop-blur-2xl bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-purple-600/15 animate-glass-float" />
      </div>
      <NetworkAnimation />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 min-h-[calc(100vh-120px)]">
          {/* Left Side - Text Content (Hi I'm Laiba) */}
          <div className="flex-1 text-white space-y-6 lg:space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight overflow-hidden min-h-[1.2em]">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                {line1}
                {line1.length < LINE1.length && <span className={`inline-block w-0.5 h-[0.9em] align-middle bg-purple-400 ml-0.5 ${cursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-75`}>|</span>}
              </span>
            </h1>
            <p className="text-3xl lg:text-5xl font-bold overflow-hidden min-h-[1.2em]">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                {line2}
                {line1 === LINE1 && line2.length < LINE2.length && <span className={`inline-block w-0.5 h-[0.9em] align-middle bg-pink-400 ml-0.5 ${cursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-75`}>|</span>}
              </span>
            </p>
            <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
              I specialize in creating beautiful, responsive, and user-friendly web experiences. Transforming designs into interactive websites using modern technologies. Passionate about clean code, performance, and delivering exceptional user experiences.
            </p>

            {/* Contact Us Button */}
            <Link href="/contact" className="inline-block animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
              <button className="mt-8 px-8 py-4 bg-purple-900 hover:bg-purple-800 text-white font-semibold rounded-full transition-all duration-300 shadow shadow-purple-400/30 hover:shadow-md hover:shadow-purple-400/40">
                Contact Us
              </button>
            </Link>

            {/* Accordion */}
            <div className="mt-10 animate-fade-in-up max-w-2xl" style={{ animationDelay: '1s' }}>
              <h2 className="text-xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Quick facts
              </h2>
              <Accordion
                items={[
                  { title: 'About Me', content: 'I\'m Laiba, a frontend developer focused on building responsive, accessible, and performant web experiences with modern tools like React and Next.js.' },
                  { title: 'What I Do', content: 'I turn designs into interactive websites—semantic HTML, CSS (including Tailwind), and JavaScript. I care about clean code and great UX.' },
                  { title: 'Technologies', content: 'HTML5, CSS3, JavaScript (ES6+), React, Next.js, Tailwind CSS, and responsive design. Always learning and staying up to date with web standards.' },
                ]}
              />
            </div>
          </div>
          {/* Right Side - Profile Image (aligned to top, next to Hi I'm Laiba) */}
          <div className="flex-1 flex justify-center lg:justify-end lg:pt-0">
            <div className="relative z-50">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-yellow-500 via-blue-500 to-green-500 animate-spin-slow p-1 z-40">
                <div className="w-full h-full rounded-full bg-gray-900"></div>
              </div>
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-purple-500 animate-spin-slow-reverse p-1 z-40">
                <div className="w-full h-full rounded-full bg-gray-900"></div>
              </div>
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl z-50">
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 z-50">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face&auto=format&q=80"
                    alt="Laiba - Professional Profile"
                    fill
                    className="object-cover z-50 rounded-full"
                    priority
                    sizes="(max-width: 768px) 256px, 320px"
                    style={{ objectPosition: 'center 25%' }}
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button - Contact */}
      <Link
        href="/contact"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-purple-600 hover:bg-purple-500 text-white shadow-lg hover:shadow-purple-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Go to Contact"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </Link>
    </div>
  );
}
