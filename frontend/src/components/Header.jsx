import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-red-900/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl leading-tight">WVS Transportes</h1>
              <p className="text-red-500 text-xs font-medium">e Turismo</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-red-500 transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-red-500 transition-colors font-medium">
              Serviços
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-red-500 transition-colors font-medium">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-red-500 transition-colors font-medium">
              Contato
            </button>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white transition-all duration-300"
              onClick={() => window.open('https://wa.me/5562992754336', '_blank')}
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-red-500 transition-colors font-medium text-left">
              Início
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-red-500 transition-colors font-medium text-left">
              Serviços
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-red-500 transition-colors font-medium text-left">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-red-500 transition-colors font-medium text-left">
              Contato
            </button>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white w-full"
              onClick={() => window.open('https://wa.me/5562992754336', '_blank')}
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
