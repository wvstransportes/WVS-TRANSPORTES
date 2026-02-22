import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-red-900/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight">WVS Transportes</h3>
                <p className="text-red-500 text-xs font-medium">e Turismo</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Excelência em transporte de passageiros, fretamento empresarial e turismo em Goiânia e região. 
              Segurança, conforto e pontualidade para sua empresa ou evento.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-red-500 text-sm transition-colors">Transporte de Passageiros</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 text-sm transition-colors">Fretamento Empresarial</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 text-sm transition-colors">Shows e Eventos</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 text-sm transition-colors">Rotas UFG Samambaia</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <a href="https://wa.me/5562992754336" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 text-sm transition-colors block">
                    (62) 99275-4336
                  </a>
                  <a href="https://wa.me/5562999664541" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 text-sm transition-colors block">
                    (62) 99966-4541
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Goiânia - GO</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-red-900/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} WVS Transportes e Turismo. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6">
              <a href="#about" className="text-gray-500 hover:text-red-500 text-sm transition-colors">
                Sobre
              </a>
              <a href="#services" className="text-gray-500 hover:text-red-500 text-sm transition-colors">
                Serviços
              </a>
              <a href="#contact" className="text-gray-500 hover:text-red-500 text-sm transition-colors">
                Contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
