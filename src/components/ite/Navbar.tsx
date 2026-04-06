'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Plane, Menu, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'deals', label: 'Deals & Packages' },
  { id: 'contact', label: 'Contact' },
  { id: 'blog', label: 'Blog' },
] as const;

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      onNavigate(sectionId);
      setMobileOpen(false);

      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [onNavigate]
  );

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg'
          : 'bg-white/80 backdrop-blur-sm'
      )}
    >
      {/* Gold accent line */}
      <div className="h-[3px] bg-gradient-to-r from-[#c8952e] via-[#e6b84d] to-[#c8952e]" />

      {/* Top bar - phone number */}
      <div className="hidden lg:block bg-[#0a1628] text-white/80 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-end py-1.5 gap-6">
          <a
            href="tel:+233302823536"
            className="flex items-center gap-1.5 hover:text-[#e6b84d] transition-colors"
          >
            <Phone className="size-3" />
            <span>+233 302 823536</span>
          </a>
          <span className="text-white/30">|</span>
          <span>Mon-Fri: 8AM-6PM | Sat: 9AM-2PM</span>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="relative flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-[#c8952e] to-[#a07425] shadow-md group-hover:shadow-lg transition-shadow">
              <Plane className="size-5 text-white -rotate-45" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tight text-[#0a1628]">
                ITE
              </span>
              <span className="text-[10px] font-medium tracking-widest text-[#c8952e] uppercase hidden sm:block">
                Travel Exchange
              </span>
            </div>
          </button>

          {/* Desktop navigation links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={cn(
                    'relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                    isActive
                      ? 'text-[#c8952e]'
                      : 'text-[#0a1628]/70 hover:text-[#0a1628] hover:bg-[#0a1628]/5'
                  )}
                >
                  {link.label}
                  {/* Active indicator */}
                  <span
                    className={cn(
                      'absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-[#c8952e] transition-all duration-300',
                      isActive ? 'w-5' : 'w-0'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right side: CTA + Mobile menu */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <Button
              onClick={() => handleNavigate('contact')}
              className="hidden lg:inline-flex bg-gradient-to-r from-[#c8952e] to-[#e6b84d] text-[#0a1628] font-semibold hover:from-[#b8851e] hover:to-[#d6a83d] shadow-md hover:shadow-lg transition-all duration-200 rounded-lg px-6"
            >
              Book Now
            </Button>

            {/* Mobile hamburger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-[#0a1628] hover:bg-[#0a1628]/10"
                >
                  <Menu className="size-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[320px] sm:max-w-sm bg-[#0a1628] border-l border-[#c8952e]/20 p-0"
              >
                {/* Mobile header */}
                <div className="flex flex-col pt-8 px-6">
                  {/* Mobile logo */}
                  <div className="flex items-center gap-2.5 mb-8">
                    <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-[#c8952e] to-[#a07425]">
                      <Plane className="size-5 text-white -rotate-45" />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-xl font-bold tracking-tight text-white">
                        ITE
                      </span>
                      <span className="text-[10px] font-medium tracking-widest text-[#c8952e] uppercase">
                        Travel Exchange
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#c8952e]/30 to-transparent mb-6" />
                </div>

                {/* Navigation links */}
                <div className="flex flex-col gap-1 px-3">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => handleNavigate(link.id)}
                        className={cn(
                          'flex items-center w-full text-left px-4 py-3 rounded-lg text-[15px] font-medium transition-all duration-200',
                          isActive
                            ? 'bg-[#c8952e]/15 text-[#e6b84d]'
                            : 'text-white/70 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile footer */}
                <div className="mt-auto px-6 pb-8 pt-8">
                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#c8952e]/30 to-transparent mb-6" />

                  {/* CTA button */}
                  <Button
                    onClick={() => handleNavigate('contact')}
                    className="w-full bg-gradient-to-r from-[#c8952e] to-[#e6b84d] text-[#0a1628] font-semibold hover:from-[#b8851e] hover:to-[#d6a83d] shadow-lg rounded-lg py-6 text-base"
                  >
                    Book Now
                  </Button>

                  {/* Phone */}
                  <a
                    href="tel:+233302823536"
                    className="flex items-center justify-center gap-2 mt-4 text-sm text-white/50 hover:text-[#c8952e] transition-colors"
                  >
                    <Phone className="size-3.5" />
                    <span>+233 302 823536</span>
                  </a>
                </div>

                {/* Hidden title for accessibility */}
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
