import React, { useState } from 'react';
import { Container, Button } from '../ui';
import { CVDownloadButton } from '../domain';
import { siteData } from '../../data/site';

export interface HeaderProps {
  activeSection?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection = 'home' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    {id: 'about', label: 'About Me' },
    { id: 'services', label: 'Services' },
    // { id: 'projects', label: 'My Work' },
    // { id: 'about', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false); // Close mobile menu after navigation
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 text-xl font-bold text-white hover:text-cyan-400 transition-colors"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-cyan-500/25">
              {siteData.initials}
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-cyan-400 relative ${
                  activeSection === item.id
                    ? 'text-cyan-400'
                    : 'text-gray-300'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400 rounded-full"></div>
                )}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <CVDownloadButton
              cvPath={siteData.cvPath}
              variant="ghost"
              size="sm"
              className="bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 px-4 py-2 rounded-full font-medium transition-all duration-300 shadow-lg shadow-slate-500/25 hover:shadow-slate-500/40"
            >
              <span>📄 CV</span>
            </CVDownloadButton>
            <Button
              size="sm"
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700 px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              Contact Me
            </Button>
            
            {/* Mobile Menu Button - placeholder for now */}
            <button 
              className="md:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-800/95 backdrop-blur-md border-t border-slate-700">
          <Container>
            <nav className="py-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-sm font-medium transition-all duration-300 hover:text-cyan-400 py-2 px-4 rounded-lg hover:bg-slate-700/50 ${
                      activeSection === item.id
                        ? 'text-cyan-400 bg-slate-700/50'
                        : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="flex flex-col space-y-3 pt-4 border-t border-slate-700">
                  <CVDownloadButton
                    cvPath={siteData.cvPath}
                    variant="ghost"
                    size="sm"
                    className="bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 px-4 py-2 rounded-full font-medium transition-all duration-300 shadow-lg shadow-slate-500/25 hover:shadow-slate-500/40 w-full justify-center"
                  >
                    <span>📄 Download CV</span>
                  </CVDownloadButton>
                  <Button
                    size="sm"
                    onClick={() => scrollToSection('contact')}
                    className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700 px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 w-full justify-center"
                  >
                    Contact Me
                  </Button>
                </div>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
};
