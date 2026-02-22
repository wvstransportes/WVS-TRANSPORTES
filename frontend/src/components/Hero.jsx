import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from './ui/button';
import Header from './Header';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <Header />
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1765739099920-81a456008253?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXN8ZW58MHx8fHwxNzcxNzI5MTgwfDA&ixlib=rb-4.1.0&q=85"
          alt="WVS Transportes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="max-w-3xl">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-red-600/20 border border-red-600/30 rounded-full text-red-500 text-sm font-semibold">
              Excelência em Transporte
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            WVS Transportes
            <span className="block text-red-600 mt-2">e Turismo</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Soluções completas em transporte de passageiros, fretamento empresarial e turismo. 
            Segurança, conforto e pontualidade para sua empresa ou evento.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6 transition-all duration-300 transform hover:scale-105"
              onClick={() => window.open('https://wa.me/5562992754336', '_blank')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Solicitar Orçamento
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-red-600 text-red-500 hover:bg-red-600 hover:text-white text-lg px-8 py-6 transition-all duration-300"
              onClick={() => {
                const element = document.getElementById('services');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Nossos Serviços
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-red-900/30">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">15+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Clientes Atendidos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Satisfação</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
