import React from 'react';
import { Users, Briefcase, Music, GraduationCap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const services = [
  {
    icon: Users,
    title: 'Transporte de Passageiros',
    description: 'Transporte seguro e confortável para grupos e excursões com motoristas experientes e veículos modernos.',
    image: 'https://images.unsplash.com/photo-1756723701257-46513cd36fc1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHxidXMlMjB0cmFuc3BvcnR8ZW58MHx8fHwxNzcxNzI5MTg0fDA&ixlib=rb-4.1.0&q=85'
  },
  {
    icon: Briefcase,
    title: 'Fretamento Empresarial',
    description: 'Soluções personalizadas de transporte corporativo para sua empresa, garantindo pontualidade e produtividade.',
    image: 'https://images.pexels.com/photos/6307071/pexels-photo-6307071.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
  },
  {
    icon: Music,
    title: 'Shows e Eventos',
    description: 'Transporte especializado para eventos, shows e festivais com toda a logística necessária.',
    image: 'https://images.unsplash.com/photo-1768100677919-9bfef26fd651?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjBidXN8ZW58MHx8fHwxNzcxNzI5MTgwfDA&ixlib=rb-4.1.0&q=85'
  },
  {
    icon: GraduationCap,
    title: 'Rotas para UFG Campus Samambaia',
    description: 'Transporte diário confortável e seguro para estudantes e funcionários da UFG em Goiânia.',
    image: 'https://images.unsplash.com/photo-1765739099920-81a456008253?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXN8ZW58MHx8fHwxNzcxNzI5MTgwfDA&ixlib=rb-4.1.0&q=85'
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
