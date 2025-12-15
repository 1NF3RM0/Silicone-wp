
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/ai-vs-hand-coded', label: 'AI vs. Hand-coded' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 shadow-md text-gray-200">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link href="/" className="text-gray-200 hover:text-blue-400">Silicone Innovations</Link>
        </div>
        <div className="hidden md:flex space-x-4">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-200 hover:text-blue-400">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-200 hover:text-blue-400 focus:outline-none">
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-800 pb-4">
          <div className="flex flex-col items-center space-y-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block px-3 py-2 text-base font-medium text-gray-200 hover:text-blue-400" onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
