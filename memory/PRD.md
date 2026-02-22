# PRD - WVS Transportes e Turismo

## Problem Statement Original
Criar um site para WVS Transportes e Turismo com:
- Telefones de contato linkados com WhatsApp: (62) 99275-4336 e (62) 99966-4541
- Serviços: transporte de passageiros, fretamento empresarial, shows e eventos, rotas para faculdade UFG Campus Samambaia em Goiânia
- Cores: preto e vermelho
- Estilo: corporativo profissional

## User Personas
- **Empresas**: Buscam fretamento corporativo confiável para funcionários
- **Organizadores de Eventos**: Precisam de transporte para grandes grupos
- **Estudantes UFG**: Necessitam transporte diário para o campus
- **Agências de Turismo**: Parceiros para excursões e viagens

## Core Requirements (Static)
1. Landing page corporativa profissional
2. Design em preto e vermelho
3. Links diretos para WhatsApp (2 números)
4. Seções: Hero, Serviços, Sobre, Contato, Footer
5. Responsivo e moderno
6. Navegação suave entre seções

## What's Been Implemented (Dec 2024)

### Frontend ✅
- **Hero Section**: Background com imagem de ônibus, CTAs principais, estatísticas
- **Header**: Navegação fixa com logo e menu responsivo
- **Services Section**: Grid 2x2 com 4 serviços principais (cards com imagens e ícones)
- **About Section**: Layout duas colunas com features e imagem
- **Contact Section**: Dois cards de WhatsApp com botões de ação
- **Footer**: Informações da empresa e links de navegação
- **Design System**: Preto (#000000) e Vermelho (#DC2626) como cores principais
- **Components**: Usando shadcn/ui (Button, Card)

### Tecnologias
- React 19
- Tailwind CSS
- Shadcn UI Components
- React Router DOM

## Prioritized Backlog

### P0 Features (Next)
- Backend com formulário de orçamento
- Galeria de fotos da frota
- Seção de depoimentos de clientes

### P1 Features
- Sistema de solicitação de orçamento online
- Integração com API de rotas/horários
- Painel administrativo

### P2 Features
- Blog/Notícias
- Área do cliente
- Sistema de rastreamento de viagens

## Next Tasks
1. Adicionar backend para formulário de contato
2. Criar galeria de fotos dos veículos
3. Implementar seção de depoimentos
4. Otimizar SEO e meta tags
