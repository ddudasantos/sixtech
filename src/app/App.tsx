import { Code2, Globe, Zap, Rocket, Menu, X, ArrowRight, CheckCircle2, Star, Moon, Sun } from 'lucide-react';
import logoDark from '../imports/C_pia_de_Logotipo_para_Empresa_de_Tecnologia__TI__Inform_tica_-.png';
import logoLight from '../imports/C_pia_de_Logotipo_para_Empresa_de_Tecnologia__TI.png';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const services = [
    {
      icon: Globe,
      title: 'Essential',
      price: 'R$ 890/mês',
      description: 'Presença digital profissional para pequenas empresas e profissionais autônomos.',
      features: ['Landing page ou site institucional', 'Hospedagem profissional', 'Certificado SSL', 'Manutenção preventiva', 'Suporte remoto via AnyDesk', 'Backup periódico']
    },
    {
      icon: Zap,
      title: 'Business',
      price: 'R$ 1.990/mês',
      description: 'Automação, atendimento otimizado e maior estrutura digital para sua empresa.',
      features: ['Tudo do Essential', 'Site institucional avançado', 'Chatbot inteligente', 'Integração com WhatsApp', 'Automação de atendimento', 'Relatórios de desempenho']
    },
    {
      icon: Rocket,
      title: 'Enterprise',
      price: 'R$ 4.990/mês',
      description: 'Crescimento escalável com suporte tecnológico avançado e parceria estratégica.',
      features: ['Tudo do Business', 'Loja virtual ou sistema personalizado', 'Gestão de tráfego pago', 'Consultoria estratégica', 'Reuniões periódicas', 'Atendimento remoto e presencial']
    }
  ];

  const testimonials = [
    {
      name: 'Ana Silva',
      role: 'CEO, TechStart',
      content: 'Transformaram completamente nossa presença digital. Resultados incríveis em apenas 3 meses!',
      rating: 5
    },
    {
      name: 'Carlos Mendes',
      role: 'Diretor de TI, InnovaCorp',
      content: 'Equipe extremamente técnica e profissional. Entregaram o projeto antes do prazo.',
      rating: 5
    },
    {
      name: 'Mariana Costa',
      role: 'Marketing Manager, GrowthCo',
      content: 'O melhor investimento que fizemos. ROI superou todas as expectativas.',
      rating: 5
    }
  ];

  const stats = [
    { number: '3', label: 'Planos Disponíveis' },
    { number: '24/7', label: 'Suporte Dedicado' },
    { number: '100%', label: 'Compromisso' },
    { number: '∞', label: 'Potencial de Crescimento' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed w-full bg-[#5E8B6F] dark:bg-[#3d5c49] backdrop-blur-sm z-50 border-b border-[#4A6F57] dark:border-[#2e4436] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <img src={darkMode ? logoDark : logoLight} alt="Sixtech logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-xl font-[ADLaM_Display] text-white">Sixtech</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#servicos" className="text-white/90 hover:text-white transition">Serviços</a>
              <a href="#sobre" className="text-white/90 hover:text-white transition">Sobre</a>
              <a href="#portfolio" className="text-white/90 hover:text-white transition">Portfolio</a>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-white/90 hover:bg-white/20 transition"
                aria-label="Alternar modo escuro"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <a href="#contato" className="px-6 py-2 bg-white text-[#5E8B6F] rounded-lg hover:bg-gray-100 transition font-semibold">
                Contato
              </a>
            </div>

            {/* Mobile controls */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-white/90 hover:bg-white/20 transition"
                aria-label="Alternar modo escuro"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                className="text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#5E8B6F] dark:bg-[#3d5c49] border-t border-[#4A6F57]">
            <div className="px-4 py-4 space-y-3">
              <a href="#servicos" className="block text-white/90 hover:text-white">Serviços</a>
              <a href="#sobre" className="block text-white/90 hover:text-white">Sobre</a>
              <a href="#portfolio" className="block text-white/90 hover:text-white">Portfolio</a>
              <a href="#contato" className="block px-6 py-2 bg-white text-[#5E8B6F] rounded-lg text-center font-semibold">
                Contato
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F4F8F6] to-[#F4F8F6] dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Soluções Digitais Completas para seu Negócio
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                Desenvolvimento, Banco de Dados e Marketing Digital em um só lugar.
                Transformamos ideias em resultados reais.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contato" className="px-8 py-4 bg-[#5E8B6F] text-white rounded-lg hover:bg-[#4A6F57] transition flex items-center gap-2">
                  Começar Projeto
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#portfolio" className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:border-[#5E8B6F] dark:hover:border-[#5E8B6F] transition">
                  Ver Portfolio
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Equipe colaborando"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#5E8B6F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-[#E8F0EC]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Nossos Serviços</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Oferecemos soluções completas e integradas para impulsionar seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl hover:border-[#5E8B6F] hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-[#E8F0EC] dark:bg-[#1a2e23] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#5E8B6F] transition">
                  <service.icon className="w-8 h-8 text-[#5E8B6F] group-hover:text-white transition" />
                </div>
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{service.title}</h3>
                  <span className="text-[#5E8B6F] font-semibold">{service.price}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-green-500 dark:text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                alt="Equipe trabalhando"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Somos especialistas em transformação digital
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">Nossa agência full service combina expertise técnica em desenvolvimento web com automação empresarial e estratégias digitais comprovadas, atuando como parceira tecnológica de cada cliente.</p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Nossa missão é entregar soluções de alta qualidade que geram resultados
                mensuráveis e impulsionam o crescimento dos nossos clientes.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold text-[#5E8B6F] mb-2">24/7</div>
                  <div className="text-gray-700 dark:text-gray-300">Suporte dedicado</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#5E8B6F] mb-2">100%</div>
                  <div className="text-gray-700 dark:text-gray-300">Compromisso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#5E8B6F] to-[#4A6F57]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para transformar seu negócio?
          </h2>
          <p className="text-xl text-[#E8F0EC] mb-8">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a crescer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="px-6 py-4 rounded-lg bg-white text-[#5E8B6F] placeholder-[#5E8B6F]/60 w-full sm:w-96"
            />
            <button className="px-8 py-4 bg-white text-[#5E8B6F] rounded-lg font-bold hover:bg-gray-100 transition">
              Solicitar Proposta
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-8 h-8 text-[#7BA48E]" />
                <span className="font-bold text-xl">Sixtech</span>
              </div>
              <p className="text-gray-400">
                Soluções digitais completas para o seu sucesso.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">Serviços</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#servicos" className="hover:text-white transition">Essential</a></li>
                <li><a href="#servicos" className="hover:text-white transition">Business</a></li>
                <li><a href="#servicos" className="hover:text-white transition">Enterprise</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">Empresa</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition">Portfolio</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">Contato</h3>
              <ul className="space-y-2 text-gray-400">
                <li>contato@sixworks.com</li>
                <li>(11) 9999-9999</li>
                <li>Mossoró, RN</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Sixtech. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
