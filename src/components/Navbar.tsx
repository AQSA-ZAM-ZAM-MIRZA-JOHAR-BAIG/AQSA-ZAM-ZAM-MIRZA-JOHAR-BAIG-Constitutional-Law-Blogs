'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { runWhenUserReady } from '@/lib/defer';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [interactiveReady, setInteractiveReady] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return runWhenUserReady(() => setInteractiveReady(true));
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Blogs', path: '/posts' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Certifications', path: '/publications' },
    { name: 'Awards', path: '/moots-awards' },
    { name: 'Profile', path: '/aqsa-zam-zam-mirza-johar-baig' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav aria-label="Main navigation" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      backgroundColor: scrolled ? 'rgba(10,10,20,0.95)' : 'rgba(10,10,20,0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(99,102,241,0.3)' : '1px solid rgba(255,255,255,0.05)',
      transition: 'all 0.3s ease',
      padding: '0',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Image
              src="/developer-blog-logo.svg"
              alt="Developer Blog Logo"
              width={48}
              height={48}
              style={{ borderRadius: '8px', objectFit: 'contain' }}
              priority
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              <span style={{
                fontWeight: 800,
                fontSize: '17px',
                letterSpacing: '0.06em',
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>AQSA MIRZA</span>
              <span style={{ fontSize: '9px', color: '#94a3b8', letterSpacing: '0.15em', fontWeight: 500 }}>DEV · AI/ML · CLOUD</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.filter((link) => link.path !== '/contact').map((link) => (
              <Link key={link.name} href={link.path} style={{
                textDecoration: 'none',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 500,
                color: '#cbd5e1',
                transition: 'all 0.2s',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => {
                if (!interactiveReady) return;
                (e.target as HTMLElement).style.backgroundColor = 'rgba(99,102,241,0.15)';
                (e.target as HTMLElement).style.color = '#a78bfa';
              }}
              onMouseLeave={(e) => {
                if (!interactiveReady) return;
                (e.target as HTMLElement).style.backgroundColor = 'transparent';
                (e.target as HTMLElement).style.color = '#cbd5e1';
              }}>
                {link.name}
              </Link>
            ))}
            <Link href="/contact" style={{
              textDecoration: 'none',
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              color: '#fff',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 20px rgba(99,102,241,0.4)',
              transition: 'all 0.2s',
              marginLeft: '8px',
            }}>
              Contact
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="cursor-pointer rounded-lg p-2.5 text-slate-300 hover:bg-indigo-500/15 focus-visible:outline focus-visible:outline-indigo-400 lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="max-h-[calc(100dvh-70px)] overflow-y-auto lg:hidden"
        style={{
          backgroundColor: 'rgba(10,10,20,0.98)',
          borderTop: '1px solid rgba(99,102,241,0.2)',
          padding: '16px 24px',
        }}
      >
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path} onClick={() => setIsOpen(false)} style={{
              display: 'block',
              padding: '12px 0',
              color: '#94a3b8',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              fontSize: '14px',
              fontWeight: 500,
            }}>
              {link.name}
            </Link>
          ))}
      </div>
    </nav>
  );
}
