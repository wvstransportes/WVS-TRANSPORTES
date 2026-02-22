import React from 'react';
import { Users, Briefcase, Music, GraduationCap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const services = [
  {
    icon: Users,
    title: 'Transporte de Passageiros',
    description: 'Transporte seguro e confortável para grupos e excursões com motoristas experientes e veículos modernos.',
    image: 'https://customer-assets.emergentagent.com/job_wvs-transport/artifacts/ut64dz9l_c0deaf6d-fce8-48b2-b0a6-c0adae82dd8e.jpg'
  },
  {
    icon: Briefcase,
    title: 'Fretamento Empresarial',
    description: 'Soluções personalizadas de transporte corporativo para sua empresa, garantindo pontualidade e produtividade.',
    image: 'https://customer-assets.emergentagent.com/job_wvs-transport/artifacts/fs6idcp4_a6daa63d-715d-447c-9925-1cb914ce380d.jpg'
  },
  {
    icon: Music,
    title: 'Shows e Eventos',
    description: 'Transporte especializado para eventos, shows e festivais com toda a logística necessária.',
    image: 'https://customer-assets.emergentagent.com/job_wvs-transport/artifacts/1rh51s7k_931e76a9-5537-4c56-8189-7391c6508378.jpg'
  },
  {
    icon: GraduationCap,
    title: 'Rotas para UFG Campus Samambaia',
    description: 'Transporte diário confortável e seguro para estudantes e funcionários da UFG em Goiânia.',
    image: 'https://customer-assets.emergentagent.com/job_wvs-transport/artifacts/uzzubmzm_0006df57-77d4-4e13-a84d-cf094df7b008.jpg'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Soluções Completas em Transporte
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Oferecemos serviços especializados para atender todas as suas necessidades de transporte com qualidade e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="bg-zinc-900/50 border-red-900/20 hover:border-red-600/50 transition-all duration-300 overflow-hidden group backdrop-blur-sm"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{
                      filter: 'contrast(1.1) saturate(1.15) brightness(1.05)',
                      imageRendering: 'crisp-edges'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>
                  <div className="absolute top-4 left-4 w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
