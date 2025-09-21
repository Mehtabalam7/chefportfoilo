'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChefHat, Menu } from 'lucide-react';

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#portfolio', label: 'Creations' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .map(link => (link.href.includes('/#') ? document.getElementById(link.href.split('/#')[1]) : null))
        .filter((el): el is HTMLElement => !!el);

      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.body.offsetHeight;
      const headerOffset = 150;

      if (scrollPosition + windowHeight >= documentHeight - 50) {
        setActiveLink('/#contact');
        return;
      }
      
      if (scrollPosition < 200) {
        setActiveLink('/');
        return;
      }

      let currentSectionId = '';
      for (const section of sections) {
          const sectionTop = section.offsetTop - headerOffset;
          const sectionBottom = sectionTop + section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSectionId = section.id;
            break;
          }
      }

      if (currentSectionId) {
        setActiveLink(`/#${currentSectionId}`);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = activeLink === href;

    return (
      <Link
        href={href}
        className={cn(
          'text-lg font-medium transition-colors hover:text-primary',
          isActive ? 'text-primary' : 'text-foreground/80'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {label}
      </Link>
    );
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-9/10 mx-auto flex h-24 items-center">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <ChefHat className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold font-headline">Chef Ataullah</span>
          </Link>
          
          <nav className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>

          <div className="flex items-center md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger>
                <Menu className="h-10 w-10" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col space-y-4 p-4">
                  <Link href="/" className="mr-6 flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <ChefHat className="h-9 w-9 text-primary" />
                    <span className="text-2xl font-bold font-headline">Chef Ataullah</span>
                  </Link>
                  <nav className="flex flex-col space-y-4">
                    {navLinks.map((link) => (
                       <NavLink key={link.href} {...link} />
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
