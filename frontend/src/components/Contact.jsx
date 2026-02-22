import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';

const Contact = () => {
  const whatsappNumbers = [
    { number: '5562992754336', display: '(62) 99275-4336' },
    { number: '5562999664541', display: '(62) 99966-4541' }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-zinc-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Entre em Contato</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Solicite seu Orçamento
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Entre em contato conosco através do WhatsApp e receba um atendimento personalizado.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* WhatsApp Cards */}
            {whatsappNumbers.map((contact, index) => (
              <div 
                key={index}
                className="bg-zinc-900/50 border border-red-900/20 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">WhatsApp {index + 1}</h3>
                      <p className="text-gray-400 text-sm">Atendimento rápido</p>
                    </div>
                  </div>
                </div>
                <p className="text-2xl font-bold text-red-500 mb-6">{contact.display}</p>
                <Button 
                  className="w-full bg-red-600 hover:bg-red-700 text-white transition-all duration-300 transform hover:scale-105"
                  size="lg"
                  onClick={() => window.open(`https://wa.me/${contact.number}`, '_blank')}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Chamar no WhatsApp
                </Button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/30 border border-red-900/10 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-red-500" />
              </div>
              <h4 className="text-white font-bold mb-2">Localização</h4>
              <p className="text-gray-400 text-sm">Goiânia - GO</p>
            </div>

            <div className="bg-zinc-900/30 border border-red-900/10 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-red-500" />
              </div>
              <h4 className="text-white font-bold mb-2">Horário</h4>
              <p className="text-gray-400 text-sm">24h por dia, 7 dias por semana</p>
            </div>

            <div className="bg-zinc-900/30 border border-red-900/10 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-red-500" />
              </div>
              <h4 className="text-white font-bold mb-2">Atendimento</h4>
              <p className="text-gray-400 text-sm">Resposta em minutos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
