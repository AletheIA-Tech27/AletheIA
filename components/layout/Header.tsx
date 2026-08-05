"use client";

import { useState } from 'react';
import { HeaderProps } from '@/types/components';
import { cn } from '@/lib/utils';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';

export default function Header({ businessName, logo, navigation, contactInfo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur dark:bg-gray-900/95">
      <Container maxWidth="7xl">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Business Name */}
          <div className="flex items-center gap-3">
            {logo && (
              <img src={logo} alt={businessName} className="h-8 w-auto" />
            )}
            <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {businessName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contact Info (Desktop) */}
          {contactInfo && (contactInfo.phone || contactInfo.email) && (
            <div className="hidden md:flex items-center gap-4">
              {contactInfo.phone && (
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-1 text-sm text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                >
                  <Icon name="phone" size="sm" />
                  {contactInfo.phone}
                </a>
              )}
              {contactInfo.email && (
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-1 text-sm text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                >
                  <Icon name="mail" size="sm" />
                  {contactInfo.email}
                </a>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <Icon name="x" size="lg" /> : <Icon name="menu" size="lg" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t">
            <nav className="flex flex-col space-y-2 py-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {contactInfo && (contactInfo.phone || contactInfo.email) && (
              <div className="flex flex-col gap-2 border-t px-4 py-4">
                {contactInfo.phone && (
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                  >
                    <Icon name="phone" size="sm" />
                    {contactInfo.phone}
                  </a>
                )}
                {contactInfo.email && (
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                  >
                    <Icon name="mail" size="sm" />
                    {contactInfo.email}
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Container>
    </header>
  );
}
