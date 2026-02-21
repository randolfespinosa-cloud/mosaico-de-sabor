import { Menu, Phone, MapPin, Clock, ChevronDown } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-[#C4563D]">Mosaico de Sabor</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-[#C4563D] transition-colors">
                Inicio
              </button>
              <button onClick={() => scrollToSection('menu')} className="text-gray-700 hover:text-[#C4563D] transition-colors">
                Menú
              </button>
              <button onClick={() => scrollToSection('nosotros')} className="text-gray-700 hover:text-[#C4563D] transition-colors">
                Nosotros
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-700 hover:text-[#C4563D] transition-colors">
                Contacto
              </button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6 text-gray-700" />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button onClick={() => scrollToSection('inicio')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                Inicio
              </button>
              <button onClick={() => scrollToSection('menu')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                Menú
              </button>
              <button onClick={() => scrollToSection('nosotros')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                Nosotros
              </button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                Contacto
              </button>
            </div>
          )}
        </div>
      </nav>

      <section id="inicio" className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Un pedazo de tradición en cada rebanada
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Pizzas artesanales hechas en horno de leña con masa madre y los ingredientes más frescos
          </p>
          <button
            onClick={() => scrollToSection('menu')}
            className="bg-[#C4563D] hover:bg-[#A84532] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Ver Menú y Pedir
          </button>

          <button
            onClick={() => scrollToSection('menu')}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown className="h-10 w-10 text-white" />
          </button>
        </div>
      </section>

      <section id="menu" className="py-20 px-4 bg-gradient-to-b from-[#FFF8F0] via-white to-[#FFF8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#7BA05B] font-semibold tracking-wider text-sm uppercase mb-3">Creaciones Culinarias</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center bg-gradient-to-r from-[#C4563D] to-[#A84532] bg-clip-text text-transparent mb-4">
              Nuestro Menú
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#7BA05B] to-[#C4563D] mx-auto"></div>
            <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
              Cada pizza es una obra de arte culinaria, preparada con pasión y los ingredientes más exquisitos
            </p>
          </div>

          <div className="mb-16">
            <div className="flex items-center mb-8">
              <h3 className="text-3xl font-bold text-gray-800">Clásicas</h3>
              <div className="flex-grow ml-4 h-0.5 bg-gradient-to-r from-[#7BA05B] to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#7BA05B]">
                <div className="relative p-8">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#7BA05B] to-transparent opacity-5 rounded-bl-3xl"></div>
                  <div className="relative">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-gray-900 group-hover:text-[#C4563D] transition-colors">Margherita</h4>
                        <p className="text-sm text-[#7BA05B] font-medium mt-1">Clásica Italiana</p>
                      </div>
                      <span className="text-3xl font-bold text-[#C4563D] whitespace-nowrap">$450</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Salsa de tomate de la casa, mozzarella fresca, hojas de albahaca y aceite de oliva virgen extra.
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#7BA05B]"></span>
                      Vegetariana
                    </div>
                  </div>
                </div>
              </div>

              <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#C4563D]">
                <div className="relative p-8">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C4563D] to-transparent opacity-5 rounded-bl-3xl"></div>
                  <div className="relative">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-gray-900 group-hover:text-[#C4563D] transition-colors">Pepperoni</h4>
                        <p className="text-sm text-[#C4563D] font-medium mt-1">Favorita del Público</p>
                      </div>
                      <span className="text-3xl font-bold text-[#C4563D] whitespace-nowrap">$550</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Doble porción de pepperoni crujiente sobre nuestra base clásica de queso fundido.
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#C4563D]"></span>
                      Con Carne
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <div className="flex items-center mb-8">
              <h3 className="text-3xl font-bold text-gray-800">Especiales "Mosaico"</h3>
              <div className="flex-grow ml-4 h-0.5 bg-gradient-to-r from-[#C4563D] to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="group relative bg-gradient-to-br from-white to-[#FFF8F0] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-[#C4563D]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#C4563D] to-transparent opacity-10 rounded-bl-3xl"></div>
                <div className="relative p-8">
                  <div className="inline-block bg-[#C4563D] text-white px-3 py-1 rounded-full text-xs font-bold mb-4">Recomendado</div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900">La Mosaico</h4>
                      <p className="text-sm text-[#C4563D] font-medium mt-1">Joya de la Casa</p>
                    </div>
                    <span className="text-3xl font-bold text-[#C4563D] whitespace-nowrap">$750</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Prosciutto, rúcula fresca, lascas de queso parmesano y una suave reducción de vinagre balsámico.
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#C4563D]"></span>
                    Premium
                  </div>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-white to-[#FFF8F0] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-[#C4563D]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#C4563D] to-transparent opacity-10 rounded-bl-3xl"></div>
                <div className="relative p-8">
                  <div className="inline-block bg-[#C4563D] text-white px-3 py-1 rounded-full text-xs font-bold mb-4">Favorita</div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900">Cuatro Quesos</h4>
                      <p className="text-sm text-[#C4563D] font-medium mt-1">Premium</p>
                    </div>
                    <span className="text-3xl font-bold text-[#C4563D] whitespace-nowrap">$650</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Mozzarella, gorgonzola, parmesano y provolone con un toque especial de miel picante.
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#C4563D]"></span>
                    Vegetariana
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center mb-8">
              <h3 className="text-3xl font-bold text-gray-800">Bebidas</h3>
              <div className="flex-grow ml-4 h-0.5 bg-gradient-to-r from-[#7BA05B] to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#7BA05B]">
                <div className="relative p-8">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#7BA05B] to-transparent opacity-5 rounded-bl-3xl"></div>
                  <div className="relative">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h4 className="text-2xl font-bold text-gray-900 group-hover:text-[#7BA05B] transition-colors">Limonada Artesanal</h4>
                      <span className="text-3xl font-bold text-[#7BA05B] whitespace-nowrap">$150</span>
                    </div>
                    <p className="text-sm text-[#7BA05B] font-medium mb-3">Refrescante Natural</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#7BA05B]"></span>
                      100% Natural
                    </div>
                  </div>
                </div>
              </div>

              <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#C4563D]">
                <div className="relative p-8">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C4563D] to-transparent opacity-5 rounded-bl-3xl"></div>
                  <div className="relative">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h4 className="text-2xl font-bold text-gray-900 group-hover:text-[#C4563D] transition-colors">Cervezas Importadas</h4>
                      <span className="text-3xl font-bold text-[#C4563D] whitespace-nowrap">$250</span>
                    </div>
                    <p className="text-sm text-[#C4563D] font-medium mb-3">Selección Premium</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#C4563D]"></span>
                      Importadas
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="nosotros" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-[#C4563D] mb-12">
            Sobre Nosotros
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
                En <span className="font-bold text-[#C4563D]">Mosaico de Sabor</span>, creemos que una buena pizza es una obra de arte.
                Nacimos de la pasión por lograr la masa perfecta, crujiente por fuera y suave por dentro.
              </p>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                Cada pizza que sale de nuestro horno es un tributo a la tradición, utilizando solo ingredientes
                de la más alta calidad para crear una experiencia inolvidable en tu paladar.
              </p>
            </div>

            <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?q=80&w=2070&auto=format&fit=crop"
                alt="Ingredientes frescos"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="py-16 sm:py-20 bg-[#C4563D] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para probar la diferencia?
          </h2>
          <p className="text-xl sm:text-2xl mb-12">
            Haz tu pedido rápido y sin complicaciones
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <MapPin className="h-12 w-12 mb-3" />
              <h3 className="text-xl font-bold mb-2">Dirección</h3>
              <p className="text-lg">Av. Principal 123, Zona Céntrica</p>
            </div>

            <div className="flex flex-col items-center">
              <Clock className="h-12 w-12 mb-3" />
              <h3 className="text-xl font-bold mb-2">Horario</h3>
              <p className="text-lg">Martes a Domingo</p>
              <p className="text-lg">12:00 PM a 11:00 PM</p>
            </div>

            <div className="flex flex-col items-center">
              <Phone className="h-12 w-12 mb-3" />
              <h3 className="text-xl font-bold mb-2">Teléfono</h3>
              <p className="text-lg">+1 (809) 555-0123</p>
            </div>
          </div>

          <a
            href="https://wa.me/18095550123"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#25D366] hover:bg-[#20BA5A] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Pedir por WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg">
            &copy; 2024 Mosaico de Sabor. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
