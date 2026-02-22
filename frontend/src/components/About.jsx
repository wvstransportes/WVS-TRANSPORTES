import React from 'react';
import { Shield, Clock, Award, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Segurança',
    description: 'Frota moderna com manutenção preventiva e motoristas qualificados'
  },
  {
    icon: Clock,
    title: 'Pontualidade',
    description: 'Compromisso com horários e planejamento de rotas otimizadas'
  },
  {
    icon: Award,
    title: 'Qualidade',
    description: 'Veículos confortáveis e serviço de excelência'
  },
  {
    icon: HeartHandshake,
    title: 'Confiança',
    description: 'Mais de 15 anos servindo Goiânia e região'
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Sobre Nós</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Experiência e Compromisso com Você
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              A <span className="text-red-500 font-semibold">WVS Transportes e Turismo</span> é uma empresa consolidada no mercado de transporte de passageiros em Goiânia. Com mais de 15 anos de experiência, oferecemos soluções completas para empresas, instituições de ensino e eventos.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Nossa missão é proporcionar transporte seguro, confortável e pontual, com uma frota moderna e equipe altamente qualificada. Atendemos desde fretamento empresarial até grandes eventos, sempre com o mesmo compromisso de excelência.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/10 border border-red-600/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                      <p className="text-gray-500 text-sm">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_wvs-transport/artifacts/4usxizl0_bd6039f8-e36c-4cfc-8e33-7852034d9fb5.jpg"
                alt="Frota WVS Transportes"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute bottom-8 left-8 right-8 bg-red-600 rounded-xl p-6 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">15+</div>
                  <div className="text-sm text-red-100">Anos no Mercado</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">500+</div>
                  <div className="text-sm text-red-100">Clientes Satisfeitos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
