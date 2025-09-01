import React from 'react';
import { 
  Calendar, 
  Users, 
  MessageSquare, 
  FileText, 
  Star, 
  CreditCard, 
  Bell, 
  Settings, 
  Shield, 
  BarChart3,
  Clock,
  Link,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Play,
  Quote,
  TrendingUp,
  Zap,
  Heart,
  Award,
  Phone,
  Mail,
  MapPin,
  Sparkles
} from 'lucide-react';
import logoImage from './WhatsApp_Image_2025-08-15_at_13.59.22__1_-removebg-preview.png';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    {
      icon: Users,
      title: "Encuentro fácil",
      description: "Clientes encuentran su terapeuta ideal según su zona y necesidad. Terapeutas llegan a nuevos clientes gracias a la visibilidad geolocalizada.",
      color: "#8CA48F"
    },
    {
      icon: Calendar,
      title: "Agenda inteligente",
      description: "Reserva de sesiones en segundos, sin llamadas ni esperas. Gestión de agenda de forma digital y simple.",
      color: "#D58E6E"
    },
    {
      icon: CreditCard,
      title: "Pagos seguros",
      description: "Realiza tus pagos con confianza, directamente desde la plataforma. Posible servicio de pasarela de pago, según plan de suscripción de terapeuta.",
      color: "#C9A2A6"
    },
    {
      icon: Star,
      title: "Reseñas auténticas",
      description: "Testimonios que se apoyan en experiencias reales para elegir con seguridad. Las reseñas fortalecen la reputación de cada terapeuta con valoraciones verificadas.",
      color: "#A2B2C2"
    },
    {
      icon: MessageSquare,
      title: "Comunicación privada y protegida",
      description: "Canal directo y seguro mediante chat en la plataforma.",
      color: "#8CA48F"
    },
    {
      icon: FileText,
      title: "Todo en un único lugar",
      description: "Personas usuarias acceden a su historial, documentos y citas. Cada terapeuta controla su gestión en una única plataforma.",
      color: "#D58E6E"
    }
  ];

  const benefits = [
    {
      title: "Seguridad Total",
      description: "Protección completa de datos y transacciones para una experiencia confiable.",
      icon: Shield
    },
    {
      title: "Búsqueda Personalizada",
      description: "Te ayudamos a encontrar tu terapeuta que mejor se adapte a tus necesidades.",
      icon: Users
    },
    {
      title: "Flexibilidad Total",
      description: "Adapta la plataforma a tu ritmo y preferencias de trabajo.",
      icon: Settings
    }
  ];

  const stats = [
    { number: "500+", label: "Terapeutas Activos" },
    { number: "10,000+", label: "Citas Gestionadas" },
    { number: "98%", label: "Satisfacción Cliente" },
    { number: "24/7", label: "Soporte Disponible" }
  ];

  const testimonials = [
    {
      name: "Dra. María González",
      role: "Psicóloga Clínica",
      content: "dhara ha transformado completamente mi práctica. Ahora puedo dedicar más tiempo a mis pacientes y menos a la administración.",
      rating: 5
    },
    {
      name: "Lic. Carlos Mendoza",
      role: "Terapeuta Familiar",
      content: "La facilidad de uso y las funciones integradas han hecho que mi trabajo sea mucho más eficiente. Mis clientes también lo aman.",
      rating: 5
    },
    {
      name: "Dra. Ana Rodríguez",
      role: "Psiquiatra",
      content: "El sistema de verificación profesional me ha ayudado a generar más confianza con nuevos pacientes. Excelente plataforma.",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Básico",
      price: "$29",
      period: "/mes",
      description: "Perfecto para terapeutas que están comenzando",
      features: [
        "Hasta 50 clientes",
        "Calendario básico",
        "Chat con clientes",
        "Soporte por email"
      ],
      color: "#A2B2C2",
      popular: false
    },
    {
      name: "Profesional",
      price: "$59",
      period: "/mes",
      description: "Ideal para práctica establecida",
      features: [
        "Clientes ilimitados",
        "Todas las funciones",
        "Integraciones avanzadas",
        "Soporte prioritario",
        "Reportes detallados"
      ],
      color: "#8CA48F",
      popular: true
    },
    {
      name: "Clínica",
      price: "$99",
      period: "/mes",
      description: "Para equipos y clínicas",
      features: [
        "Múltiples terapeutas",
        "Gestión de equipo",
        "API personalizada",
        "Soporte dedicado",
        "Capacitación incluida"
      ],
      color: "#D58E6E",
      popular: false
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Te registras en minutos",
      description: "Como cliente o terapeuta, el proceso es rápido y sencillo"
    },
    {
      step: "2",
      title: "Como cliente, buscas y reservas",
      description: "Encuentra la terapia que necesitas y reserva tu sesión"
    },
    {
      step: "3",
      title: "Como terapeuta, gestionas tu agenda",
      description: "Multiplica tu alcance y gestiona tus citas de forma simple"
    },
    {
      step: "4",
      title: "Ambos disfrutan de un espacio seguro",
      description: "Ético y transparente para todos los usuarios"
    }
  ];

  return (
    <div className="min-h-screen gradient-bg" style={{ color: '#2D3A4A' }}>
      {/* Header */}
             <header className="relative shadow-lg border-b border-white/20 sticky top-0 z-50" style={{ backgroundColor: '#F8F5F2' }}>
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0 animate-float">
                <img src={logoImage} alt="dhara" className="h-12 w-auto hover:scale-105 transition-transform duration-300" />
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium relative group">
                  Características
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#how-it-works" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium relative group">
                  Cómo Funciona
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium relative group">
                  Precios
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium relative group">
                  Testimonios
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <button 
                  className="btn-primary px-8 py-3 rounded-full text-white font-semibold shadow-lg hover-lift"
                >
                  Comenzar Ahora
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-3 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                {mobileMenuOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
                     <div className="md:hidden absolute top-20 left-0 right-0 shadow-xl border-b border-gray-200 z-50 animate-fade-in-up" style={{ backgroundColor: '#F8F5F2' }}>
            <div className="px-6 py-6 space-y-4">
              <a href="#features" className="block py-3 text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium border-b border-gray-100">Características</a>
              <a href="#how-it-works" className="block py-3 text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium border-b border-gray-100">Cómo Funciona</a>
              <a href="#pricing" className="block py-3 text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium border-b border-gray-100">Precios</a>
              <a href="#testimonials" className="block py-3 text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium border-b border-gray-100">Testimonios</a>
              <button 
                className="w-full btn-primary px-6 py-3 rounded-full text-white font-semibold shadow-lg hover-lift mt-4"
              >
                Comenzar Ahora
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-32 sm:py-40 lg:px-8 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-40 left-1/2 w-60 h-60 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="relative mx-auto max-w-5xl text-center animate-fade-in-up">
          <div className="mb-8">
                         <div className="inline-flex items-center px-6 py-3 rounded-full shadow-lg border border-white/20 mb-8" style={{ backgroundColor: '#F8F5F2' }}>
               <Sparkles size={20} className="text-green-600 mr-2" />
               <span className="text-sm font-medium text-gray-700">Plataforma líder en terapias naturales</span>
             </div>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8 text-shadow">
            <span className="text-gradient">Dhara:</span> el punto de encuentro de las{' '}
            <span className="text-gradient">terapias naturales</span>
          </h1>
          <p className="text-xl sm:text-2xl leading-relaxed mb-12 opacity-90 max-w-3xl mx-auto font-light">
            Una comunidad que conecta personas con terapeutas, y una herramienta que facilita y simplifica su gestión.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button 
              className="btn-primary px-10 py-5 rounded-full text-white font-semibold text-lg shadow-xl hover-lift flex items-center justify-center gap-3 min-w-[280px]"
            >
              <span className="text-2xl">👉</span>
              Soy terapeuta – Quiero unirme
              <ArrowRight size={24} className="icon-glow" />
            </button>
                         <button 
               className="px-10 py-5 rounded-full font-semibold text-lg border-2 hover-lift flex items-center justify-center gap-3 min-w-[280px] shadow-xl transition-all duration-300"
               style={{ borderColor: '#A2B2C2', color: '#2D3A4A', backgroundColor: '#F8F5F2' }}
             >
              <span className="text-2xl">👉</span>
              Soy cliente – Quiero encontrar mi bienestar
              <ArrowRight size={24} className="icon-glow" />
            </button>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-green-600" />
              <span>100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-green-600" />
              <span>500+ Terapeutas</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} className="text-green-600" />
              <span>98% Satisfacción</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#F5F1EC' }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="relative">
                  <div className="text-4xl md:text-5xl font-bold mb-3 text-gradient group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base opacity-70 font-medium group-hover:opacity-100 transition-opacity duration-300">
                    {stat.label}
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-100 to-orange-100 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Dhara Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Heart size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Nuestra misión</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 text-shadow">¿Qué es Dhara?</h3>
            <div className="max-w-4xl mx-auto space-y-8 text-lg md:text-xl leading-relaxed opacity-90">
              <p className="font-light">
                Dhara nace para acercar las terapias naturales al mundo. 
                Creemos que el bienestar comienza en la búsqueda, en ese primer paso de cuidarte. Por eso, hemos creado una plataforma que honra a los terapeutas y facilita a las personas encontrar, reservar y vivir la experiencia que necesitan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                                 <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20" style={{ backgroundColor: '#F8F5F2' }}>
                   <div className="flex items-center mb-6">
                     <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                       <Users size={24} className="text-green-600" />
                     </div>
                     <h4 className="text-2xl font-bold text-gradient">Para terapeutas:</h4>
                   </div>
                   <p className="text-lg leading-relaxed">Visibilidad real, gestión simple y más tiempo para lo que importa.</p>
                 </div>
                                 <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20" style={{ backgroundColor: '#F8F5F2' }}>
                   <div className="flex items-center mb-6">
                     <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mr-4">
                       <Heart size={24} className="text-orange-600" />
                     </div>
                     <h4 className="text-2xl font-bold text-gradient">Para clientes:</h4>
                   </div>
                   <p className="text-lg leading-relaxed">Un mapa de bienestar natural en tu mano, con reseñas verificadas y comunicación segura.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 px-6 lg:px-8" style={{ backgroundColor: '#F8F5F2' }}>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Zap size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Proceso simple</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">¿Cómo funciona Dhara?</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Un proceso simple y transparente para conectar personas con terapeutas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-bold text-white shadow-xl group-hover:scale-110 transition-transform duration-300 animate-pulse-glow"
                    style={{ backgroundColor: '#8CA48F' }}
                  >
                    {step.step}
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <h4 className="text-xl font-bold mb-4 text-gradient">{step.title}</h4>
                  <p className="opacity-70 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client and Therapist Benefits Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Award size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Beneficios exclusivos</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">Diseñado para ambos</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Cada usuario encuentra exactamente lo que necesita en Dhara
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Para Clientes */}
            <div className="p-10 rounded-2xl card-hover shadow-xl border border-white/20" style={{ backgroundColor: '#F8F5F2' }}>
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mr-6">
                  <Heart size={32} className="text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-gradient">Para Clientes</h3>
              </div>
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Plataforma gratuita</h4>
                    <p className="text-base opacity-70">Acceso completo sin costos para los usuarios</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Encuentra tu terapeuta de forma sencilla</h4>
                    <p className="text-base opacity-70">Búsqueda por zona o tipo de terapia</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Reserva tus sesiones online</h4>
                    <p className="text-base opacity-70">Con total seguridad y facilidad</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Guarda tus favoritos</h4>
                    <p className="text-base opacity-70">Lleva un registro de tus citas y documentos</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Diferentes modalidades de consulta</h4>
                    <p className="text-base opacity-70">Presencial, online o híbrida según tus necesidades</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Para Terapeutas */}
            <div className="p-10 rounded-2xl card-hover shadow-xl border border-white/20" style={{ backgroundColor: '#F8F5F2' }}>
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mr-6">
                  <Users size={32} className="text-orange-600" />
                </div>
                <h3 className="text-3xl font-bold text-gradient">Para Terapeutas</h3>
              </div>
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Plataforma adaptada a tus necesidades</h4>
                    <p className="text-base opacity-70">3 planes de suscripción disponibles</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Perfil completo y visible</h4>
                    <p className="text-base opacity-70">En el mapa de bienestar natural</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Agenda digital</h4>
                    <p className="text-base opacity-70">Gestión automática de citas</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Herramientas de software</h4>
                    <p className="text-base opacity-70">Que simplifican tu gestión</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Una comunidad que respeta tu trabajo</h4>
                    <p className="text-base opacity-70">Sin comisiones ni favoritismos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 lg:px-8" style={{ backgroundColor: '#F5F1EC' }}>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Zap size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Funcionalidades avanzadas</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">¿Qué ofrece la plataforma?</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Herramientas completas para conectar, gestionar y facilitar el bienestar natural
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group"
                  style={{ backgroundColor: '#F8F5F2' }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon size={32} style={{ color: feature.color }} className="icon-glow" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-gradient">{feature.title}</h4>
                  <p className="opacity-70 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Star size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Ventajas únicas</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">¿Por qué elegir Dhara?</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Una plataforma diseñada para conectar y facilitar el bienestar natural.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="relative">
                    <div 
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300 animate-pulse-glow"
                      style={{ backgroundColor: '#8CA48F' }}
                    >
                      <Icon size={32} color="white" className="icon-glow" />
                    </div>
                    <h4 className="text-2xl font-bold mb-4 text-gradient">{benefit.title}</h4>
                    <p className="opacity-70 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">{benefit.description}</p>
                    <div className="absolute -inset-4 bg-gradient-to-r from-green-100 to-orange-100 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 px-6 lg:px-8" style={{ backgroundColor: '#F8F5F2' }}>
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <Quote size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Testimonios reales</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">Lo que dicen sobre Dhara</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Experiencias reales de nuestra comunidad de terapeutas y clientes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group"
                style={{ backgroundColor: '#F8F5F2' }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                    <Quote size={24} className="text-green-600" />
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="#8CA48F" color="#8CA48F" className="icon-glow" />
                    ))}
                  </div>
                </div>
                <p className="mb-6 leading-relaxed opacity-80 text-lg group-hover:opacity-100 transition-opacity duration-300">"{testimonial.content}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-sm opacity-60 font-medium">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <CreditCard size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Planes flexibles</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">Planes que se adaptan a ti</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Elige el plan perfecto para tu práctica. Todos incluyen 30 días de prueba gratuita.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-10 rounded-2xl card-hover shadow-xl border border-white/20 relative ${plan.popular ? 'ring-2 ring-green-600 scale-105' : ''}`}
                style={{ backgroundColor: '#F8F5F2' }}
              >
                {plan.popular && (
                  <div 
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 px-6 py-2 rounded-full text-sm font-bold text-white shadow-lg"
                    style={{ backgroundColor: '#8CA48F' }}
                  >
                    ⭐ Más Popular
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h4 className="text-3xl font-bold mb-4 text-gradient">{plan.name}</h4>
                  <div className="flex items-baseline justify-center mb-4">
                    <span className="text-5xl font-bold" style={{ color: plan.color }}>
                      {plan.price}
                    </span>
                    <span className="text-xl opacity-60 ml-2">{plan.period}</span>
                  </div>
                  <p className="opacity-70 text-lg">{plan.description}</p>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center group">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle size={16} style={{ color: plan.color }} />
                      </div>
                      <span className="text-base font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 hover-lift ${
                    plan.popular ? 'text-white shadow-xl' : 'border-2'
                  }`}
                  style={plan.popular 
                    ? { backgroundColor: plan.color } 
                    : { borderColor: plan.color, color: plan.color }
                  }
                >
                  Comenzar Prueba Gratuita
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 lg:px-8" style={{ backgroundColor: '#F5F1EC' }}>
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 mb-8">
              <MessageSquare size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Preguntas frecuentes</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">Preguntas Frecuentes</h3>
            <p className="text-xl opacity-80 max-w-3xl mx-auto font-light">
              Resolvemos las dudas más comunes sobre Dhara
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Qué diferencia a Dhara de otras plataformas de terapias?</h4>
              <p className="opacity-80 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                Dhara es la primera y única plataforma de España que impulsa y sostiene el valor de las terapias naturales, conectando personas de forma gratuita con profesionales en un espacio de bienestar consciente. Una plataforma sin comisiones por sus clientes, cada terapeuta tiene las mismas oportunidades de visibilidad, según ubicación y necesidades del cliente. Apostamos por la ética, la confianza y la promoción igualitaria de las terapias naturales en toda España.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Es seguro usar Dhara para mis datos y pagos?</h4>
              <p className="opacity-80 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                Sí. Dhara cumple con la normativa de protección de datos (RGPD) y utiliza pasarelas de pago seguras y encriptadas. Tus datos personales y bancarios están siempre protegidos.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Cómo garantiza Dhara la calidad de cada terapeutas?</h4>
              <p className="opacity-80 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                Todos los perfiles son verificados y cuentan con reseñas reales de clientes. Además, revisamos periódicamente la calidad y el cumplimiento de buenas prácticas para asegurar confianza y respeto en cada experiencia.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Puedo usar Dhara desde cualquier lugar de España?</h4>
              <p className="opacity-80 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                Por supuesto. Dhara está disponible en todo el territorio nacional y seguirá ampliándose. Tanto clientes como terapeutas pueden acceder fácilmente desde cualquier dispositivo con conexión a internet.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Dhara cobra comisiones a terapeutas?</h4>
              <p className="opacity-100 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                No. Dhara no se queda con ningún porcentaje de tus ingresos ni cobra comisiones por cada cliente. Solo pagas la suscripción mensual del plan que elijas, con total transparencia y sin costes ocultos.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl card-hover shadow-xl border border-white/20 group" style={{ backgroundColor: '#F8F5F2' }}>
              <h4 className="text-xl font-bold mb-4 text-gradient group-hover:scale-105 transition-transform duration-300">¿Qué pasa si quiero darme de baja?</h4>
              <p className="opacity-80 leading-relaxed text-lg group-hover:opacity-100 transition-opacity duration-300">
                Cada terapeuta puede cancelar su suscripción en cualquier momento, sin permanencia ni penalización. Tu cuenta dejará de estar activa al finalizar el period de pago que hayas abonado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8" style={{ backgroundColor: '#F8F5F2' }}>
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mr-6 animate-float">
              <Heart size={32} className="text-green-600" />
            </div>
            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mr-6 animate-float" style={{ animationDelay: '1s' }}>
              <TrendingUp size={32} className="text-orange-600" />
            </div>
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
              <Award size={32} className="text-pink-600" />
            </div>
          </div>
          
          <h3 className="text-4xl md:text-5xl font-bold mb-8 text-shadow">
            Dhara, un puente entre personas y terapias
          </h3>
          <p className="text-xl opacity-80 mb-12 max-w-3xl mx-auto font-light">
            Tanto si ofreces bienestar como si lo buscas, aquí tienes tu espacio.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              className="btn-primary px-10 py-5 rounded-full text-white font-bold text-lg shadow-xl hover-lift flex items-center justify-center gap-3 min-w-[280px]"
            >
              <span className="text-2xl">👉</span>
              Soy terapeuta – Empieza hoy
              <ArrowRight size={24} className="icon-glow" />
            </button>
                         <button 
               className="px-10 py-5 rounded-full font-bold text-lg border-2 hover-lift flex items-center justify-center gap-3 min-w-[280px] shadow-xl transition-all duration-300"
               style={{ borderColor: '#A2B2C2', color: '#2D3A4A', backgroundColor: '#F8F5F2' }}
             >
              <span className="text-2xl">👉</span>
              Soy cliente – Encuentra tu bienestar
              <ArrowRight size={24} className="icon-glow" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 lg:px-8 border-t border-gray-200" style={{ backgroundColor: '#F3EEE9' }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <img src={logoImage} alt="dhara" className="h-12 w-auto mr-4" />
                <h4 className="text-3xl font-bold text-gradient">dhara</h4>
              </div>
              <p className="opacity-70 text-base leading-relaxed mb-8">
                Dhara es la plataforma líder que conecta personas con terapeutas certificados. Tu bienestar es nuestra prioridad.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-base opacity-70 hover:opacity-100 transition-opacity duration-300">
                  <Phone size={18} className="mr-3 text-green-600" />
                  +1 (555) 123-4567
                </div>
                <div className="flex items-center text-base opacity-70 hover:opacity-100 transition-opacity duration-300">
                  <Mail size={18} className="mr-3 text-green-600" />
                  hola@dhara.com
                </div>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6 text-gradient">Producto</h5>
              <ul className="space-y-3 text-base opacity-70">
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Características</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Precios</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Integraciones</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Seguridad</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">API</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6 text-gradient">Soporte</h5>
              <ul className="space-y-3 text-base opacity-70">
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Documentación</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Contacto</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Estado del Sistema</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Capacitación</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6 text-gradient">Empresa</h5>
              <ul className="space-y-3 text-base opacity-70">
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Acerca de</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Blog</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Carreras</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-100 hover:text-green-600 transition-all duration-300">Términos</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
            <div className="text-base opacity-60 mb-4 md:mb-0">
              © 2024 dhara. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-6 text-base opacity-60">
              <span>Hecho con</span>
              <Heart size={18} className="text-green-600 animate-pulse" />
              <span>para terapeutas</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;