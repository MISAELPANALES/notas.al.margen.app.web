import React from 'react';
import Image from 'next/image';

export default function Homepage() {
  return (
    <div className="min-h-screen" suppressHydrationWarning>
      
      {/* Navegación */}
      <nav className="fixed w-full z-50 bg-brand-papel/90 backdrop-blur-md border-b border-brand-borde transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
              <Image
                src="/Logo_notas_al_margen.png"
                alt="Logo Notas al Margen"
                width={40}
                height={40}
                className="object-contain mix-blend-multiply opacity-90"
              />
              <span className="font-display font-semibold text-2xl tracking-tight text-brand-tinta">
                Notas al Margen
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button className="text-[11px] font-titulo italic tracking-widest uppercase text-brand-gris hover:text-brand-tinta transition-colors">
                Manifiesto
              </button>
              <button className="text-[11px] font-titulo italic tracking-widest uppercase text-brand-gris hover:text-brand-tinta transition-colors">
                El Ecosistema
              </button>
              <button className="text-sm font-cuerpo hover:text-brand-tintaSuave transition-colors">
                Ingresar
              </button>
              <button className="px-6 py-2.5 bg-brand-tinta text-brand-papel font-cuerpo font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-brand-tintaSuave transition-all duration-300">
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </nav>

      <header className="relative h-screen min-h-[700px] flex items-center justify-center pt-20">
        <div 
          className="absolute inset-0 z-0 bg-fixed bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: "url('/Gemini_Generated_Image_gsnh33gsnh33gsnh.png')" }}
        >
          <div className="absolute inset-0 bg-[#0E0E10]/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-papel via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-12">
          <span className="block mb-6 text-[12px] font-titulo italic tracking-[0.3em] uppercase text-brand-bordeSuave">
            Santuario de Creación Digital
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-light italic text-brand-papel mb-8 leading-tight drop-shadow-lg">
            El espacio donde las ideas <br/> encuentran su eternidad.
          </h1>
          <p className="text-lg md:text-xl text-brand-papelAlt mb-12 max-w-2xl mx-auto font-light leading-relaxed font-cuerpo opacity-90">
            Escribe, certifica y expande tu obra en un ecosistema diseñado para mentes críticas. Una red literaria libre de ruido industrial, construida sobre el respeto a la autoría.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="px-8 py-3.5 bg-brand-papel text-brand-tinta font-cuerpo text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-brand-papelAlt transition-colors shadow-lg">
              Comenzar a escribir
            </button>
            <button className="px-8 py-3.5 border border-brand-bordeSuave/50 text-brand-papel font-cuerpo text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-white/10 transition-colors backdrop-blur-sm">
              Explorar galerías
            </button>
          </div>
        </div>
      </header>

      <section className="py-32 px-6 bg-brand-papel relative z-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display text-brand-tinta mb-10 leading-tight">
            ¿Qué es Notas al Margen?
          </h2>
          <div className="space-y-8 text-brand-tintaSuave text-lg leading-loose font-cuerpo font-light">
            <p>
              Notas al Margen es un refugio construido exclusivamente para la introspección literaria y la conexión intelectual genuina. Diseñado para autores que buscan un entorno inmaculado, libre de las distracciones efímeras de las redes sociales convencionales, y para lectores que valoran la profundidad analítica sobre la inmediatez del consumo.
            </p>
            <p>
              En este ecosistema cada palabra posee una gravedad incalculable. Ofrecemos herramientas de vanguardia que abarcan desde un taller de escritura inmersivo hasta la certificación criptográfica automática de derechos de autor. Cada borrador que generas queda blindado en nuestros servidores, garantizando que tu propiedad intelectual esté resguardada desde el nacimiento de la primera idea.
            </p>
            <p>
              Nuestra vocación es devolverle el papel estelar al texto desnudo. A través del Museo Virtual, la Bitácora de ensayos y nuestro Podcast, fomentamos debates reales en una comunidad selecta que comprende que el proceso de creación artística es tan vital como la obra concluida.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-papelAlt overflow-hidden border-t border-brand-bordeSuave">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="block mb-4 text-[10px] font-titulo italic tracking-[0.3em] uppercase text-brand-gris">
              Arquitectura del Ecosistema
            </span>
            <h2 className="text-4xl font-display text-brand-tinta mb-6">Módulos de Creación y Resguardo</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Taller - Esmeralda */}
            <div className="bg-brand-papel p-8 border border-brand-borde/50 hover:border-brand-borde hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="w-12 h-12 bg-brand-esmeralda-100/40 border border-brand-esmeralda-100 rounded-full flex items-center justify-center mb-8 text-brand-esmeralda-500 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
                </div>
                <h3 className="text-2xl font-acento italic text-brand-tinta mb-4">El Taller</h3>
                <p className="text-sm text-brand-gris font-cuerpo leading-relaxed font-light">Lienzo de escritura inmersiva. Un entorno minimalista enfocado puramente en la carpintería literaria.</p>
              </div>
            </div>

            {/* Certificación - Azul */}
            <div className="bg-brand-papel p-8 border border-brand-borde/50 hover:border-brand-borde hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="w-12 h-12 bg-brand-azul-100/40 border border-brand-azul-100 rounded-full flex items-center justify-center mb-8 text-brand-azul-500 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
                </div>
                <h3 className="text-2xl font-acento italic text-brand-tinta mb-4">Certificación</h3>
                <p className="text-sm text-brand-gris font-cuerpo leading-relaxed font-light">Protección criptográfica continua. Registramos tu autoría en nuestros servidores con cada guardado.</p>
              </div>
            </div>

            {/* Podcast - Rosa */}
            <div className="bg-brand-papel p-8 border border-brand-borde/50 hover:border-brand-borde hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="w-12 h-12 bg-brand-rosa-100/40 border border-brand-rosa-100 rounded-full flex items-center justify-center mb-8 text-brand-rosa-500 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 016 0v8.25a3 3 0 01-3 3z" /></svg>
                </div>
                <h3 className="text-2xl font-acento italic text-brand-tinta mb-4">El Podcast</h3>
                <p className="text-sm text-brand-gris font-cuerpo leading-relaxed font-light">Desahogo artístico. Conversaciones profundas sobre el desgaste y la belleza del oficio de escribir.</p>
              </div>
            </div>

            {/* Museo - Beige */}
            <div className="bg-brand-papel p-8 border border-brand-borde/50 hover:border-brand-borde hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="w-12 h-12 bg-brand-beige-100/40 border border-brand-beige-100 rounded-full flex items-center justify-center mb-8 text-brand-beige-500 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-10.5h16.5M2.25 13.5h19.5M4.5 19.5V12m3 7.5V12m4.5 7.5V12m3 7.5V12m3 7.5V12M21 21V12" /></svg>
                </div>
                <h3 className="text-2xl font-acento italic text-brand-tinta mb-4">Museo Virtual</h3>
                <p className="text-sm text-brand-gris font-cuerpo leading-relaxed font-light">Exposiciones curatoriales. Un recorrido interactivo por las obras más excepcionales de nuestra comunidad.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-brand-papel overflow-hidden border-t border-brand-bordeSuave">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2 flex justify-center relative">
            <div className="relative mx-auto bg-white border border-brand-borde rounded-[2rem] h-[550px] w-[280px] shadow-2xl z-10 flex flex-col p-4">
              <div className="w-full h-full bg-brand-papelAlt rounded-2xl overflow-hidden relative border border-brand-bordeSuave flex flex-col p-6">
                <span className="font-titulo text-[9px] tracking-[0.2em] uppercase text-brand-esmeralda-500 mb-6 block">Taller de Escritura</span>
                <h4 className="font-display italic text-2xl text-brand-tinta mb-6">Capítulo I: El Regreso</h4>
                <div className="space-y-4 flex-1">
                  <div className="w-full h-2 bg-brand-borde rounded-full opacity-60"></div>
                  <div className="w-11/12 h-2 bg-brand-borde rounded-full opacity-60"></div>
                  <div className="w-full h-2 bg-brand-borde rounded-full opacity-60"></div>
                  <div className="w-4/5 h-2 bg-brand-borde rounded-full opacity-60"></div>
                  <div className="w-full h-2 bg-brand-borde rounded-full opacity-60"></div>
                  <div className="w-3/4 h-2 bg-brand-borde rounded-full opacity-60"></div>
                </div>
                <div className="mt-auto pt-4 border-t border-brand-bordeSuave flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-esmeralda-500 animate-pulse"></div>
                    <span className="font-cuerpo text-[10px] text-brand-gris">Guardado automático</span>
                  </div>
                  <svg className="w-4 h-4 text-brand-esmeralda-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 -bottom-6 w-48 h-48 bg-brand-esmeralda-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0 hidden md:block"></div>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="block mb-4 text-[10px] font-titulo italic tracking-[0.3em] uppercase text-brand-esmeralda-500">Autoría Asegurada</span>
            <h2 className="text-4xl md:text-5xl font-display font-light text-brand-tinta mb-8 leading-tight">Protege tu obra y construye tu legado</h2>
            <div className="space-y-6 text-brand-tintaSuave text-lg leading-relaxed font-cuerpo font-light">
              <p>
                Creemos firmemente que el trabajo intelectual tiene un valor incalculable e irreemplazable. Por este motivo fundacional hemos desarrollado un sistema de certificación continuo que se integra de manera invisible directamente en tu flujo de trabajo de escritura.
              </p>
              <p>
                Desde el instante preciso en que guardas tu primer párrafo en nuestro taller, el sistema genera un registro criptográfico inmutable que avala tu autoría de manera irrefutable ante la comunidad. Buscamos eliminar por completo el miedo endémico al plagio o a la pérdida dolorosa de información.
              </p>
              <p>
                Trabajamos incansablemente desarrollando herramientas silenciosas que te permitan concentrarte de forma exclusiva en plasmar tus ideas literarias, mientras la arquitectura asume la total responsabilidad de la preservación digital perpetua de tus textos.
              </p>
            </div>
          </div>
          
        </div>
      </section>

      <section className="py-32 px-6 bg-brand-papelAlt overflow-hidden border-t border-brand-bordeSuave">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2 flex justify-center relative">
            <div className="relative w-full max-w-lg bg-white border border-brand-borde rounded-2xl shadow-xl overflow-hidden z-10">
              <div className="h-10 bg-brand-papel border-b border-brand-borde flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-borde"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-brand-borde"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-brand-borde"></div>
              </div>
              <div className="p-8 bg-white flex flex-col gap-8 h-80">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-azul-100 flex-shrink-0 border border-brand-azul-300/50"></div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-acento italic font-bold text-brand-tinta">Mateo V.</span>
                      <span className="font-cuerpo text-[10px] text-brand-grisClaro">hace 2 horas</span>
                    </div>
                    <div className="w-48 h-2 bg-brand-papelAlt rounded mb-2"></div>
                    <div className="w-64 h-2 bg-brand-papelAlt rounded"></div>
                  </div>
                </div>
                <div className="flex gap-4 ml-8">
                  <div className="w-10 h-10 rounded-full bg-brand-rosa-100 flex-shrink-0 border border-brand-rosa-300/50"></div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-acento italic font-bold text-brand-tinta">Sigrid Valkiria</span>
                      <span className="font-cuerpo text-[10px] text-brand-grisClaro">hace 1 hora</span>
                    </div>
                    <div className="w-56 h-2 bg-brand-papelAlt rounded"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -left-6 -top-6 w-48 h-48 bg-brand-azul-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0 hidden md:block"></div>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="block mb-4 text-[10px] font-titulo italic tracking-[0.3em] uppercase text-brand-azul-500">El Café Literario</span>
            <h2 className="text-4xl md:text-5xl font-display font-light text-brand-tinta mb-8 leading-tight">Experimenta una comunidad constructiva</h2>
            <div className="space-y-6 text-brand-tintaSuave text-lg leading-relaxed font-cuerpo font-light">
              <p>
                El acto de escribir florece excepcionalmente cuando halla raíces en un entorno dictado por el respeto mutuo, la apertura analítica y la colaboración sincera. Nuestra comunidad fue programada para asegurar que el intercambio de reflexiones sea enriquecedor.
              </p>
              <p>
                Nos rehusamos a diseñar algoritmos perniciosos que fomenten la confrontación destructiva o la polarización motivada por interacciones vacías. Aquí dentro, los debates sobre técnica narrativa y las opiniones fundamentadas son siempre bienvenidas.
              </p>
              <p>
                Para salvaguardar la integridad de este espacio, gestionamos sistemas de moderación que analizan con sutileza el flujo de las publicaciones. Estamos convencidos de que un santuario creativo necesita barreras sólidas contra el ruido exterior.
              </p>
            </div>
          </div>
          
        </div>
      </section>

      {}
      <footer className="bg-brand-tinta text-brand-bordeSuave py-16 border-t border-brand-tintaSuave">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Image
              src="/Logo_notas_al_margen.png"
              alt="Sello"
              width={32}
              height={32}
              className="object-contain opacity-50 grayscale invert"
            />
            <span className="font-display text-xl italic text-brand-papelAlt">
              Notas al Margen
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-titulo tracking-widest uppercase text-brand-gris">
            <button className="hover:text-brand-papel transition-colors">Imprenta Digital</button>
            <button className="hover:text-brand-papel transition-colors">Términos de Acero</button>
            <button className="hover:text-brand-papel transition-colors">Privacidad Criptográfica</button>
          </div>
          
          <div className="text-xs font-cuerpo text-brand-gris">
            &copy; 2026 Registro y Propiedad Intelectual.
          </div>
        </div>
      </footer>

    </div>
  );
}