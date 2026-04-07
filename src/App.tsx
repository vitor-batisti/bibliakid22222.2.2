/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Smartphone, 
  BookOpen, 
  Printer, 
  Heart, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  Download,
  Users,
  Gift,
  Award,
  FileText,
  Mail,
  CreditCard,
  Sparkles,
  Cloud,
  Sun,
  Bird,
  Fish,
  Leaf,
  Anchor,
  Waves,
  Pencil,
  Palette,
  Brush,
  Eraser,
  Church,
  Highlighter
} from 'lucide-react';

// --- Tracking ---

const trackPurchase = async (value: string, currency: string = "BRL") => {
  const eventTime = Math.floor(Date.now() / 1000);
  
  // 1. Client-side tracking (Pixel)
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'Purchase', { value: parseFloat(value), currency });
  }

  // 2. Server-side tracking (CAPI)
  try {
    const response = await fetch("/api/track-purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value, currency, event_time: eventTime }),
    });
    const result = await response.json();
    console.log("Server-side tracking result:", result);
  } catch (error) {
    console.error("Error calling tracking API:", error);
  }
};

// --- Components ---

const Button = ({ children, className = "", onClick, pulsate = false }: { children: React.ReactNode, className?: string, onClick?: () => void, pulsate?: boolean }) => (
  <motion.button 
    onClick={onClick}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    animate={pulsate ? { scale: [1, 1.05, 1] } : {}}
    transition={pulsate ? { duration: 2, repeat: Infinity } : {}}
    className={`premium-btn ${className}`}
  >
    {children}
  </motion.button>
);

const Section = ({ children, className = "", id = "", containerClassName = "max-w-5xl mx-auto" }: { children: React.ReactNode, className?: string, id?: string, containerClassName?: string }) => (
  <section id={id} className={`py-12 px-4 md:py-20 ${className}`}>
    <div className={containerClassName}>
      {children}
    </div>
  </section>
);

const PriceCard = ({ title, price, features, isPopular = false, oldPrice, link = "#", description, buttonText, badgeText }: { title: string, price: string, features: string[], isPopular?: boolean, oldPrice?: string, link?: string, description?: string, buttonText?: string, badgeText?: string }) => {
  const handlePurchase = () => {
    const numericValue = price.replace(',', '.');
    trackPurchase(numericValue);
    window.location.href = link;
  };

  return (
    <div className={`premium-card p-10 border-2 flex flex-col items-center text-center ${isPopular ? 'border-premium-gold scale-105 z-10 shadow-2xl' : 'border-slate-100'}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-premium-gold text-premium-dark px-6 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap">
          {badgeText || 'Mais Vendido'}
        </div>
      )}
      <h3 className="text-xl font-bold mb-2 text-slate-700">{title}</h3>
      <p className="text-slate-400 text-sm mb-6">{description || (isPopular ? 'Acesso total + Atualizações' : 'Receba o PDF e imprima em casa')}</p>
      <div className="mb-8">
        {oldPrice && <p className="text-slate-400 line-through text-lg mb-0.5">{oldPrice}</p>}
        <div className="flex items-center justify-center gap-1">
          <span className="text-2xl font-bold text-slate-900">R$</span>
          <span className="text-6xl font-black text-slate-900">{price.split(',')[0]}</span>
          <span className="text-2xl font-bold text-slate-900">,{price.split(',')[1]}</span>
        </div>
      </div>
      <Button onClick={handlePurchase} className={`w-full mb-6 ${isPopular ? 'bg-premium-dark hover:bg-black' : ''}`}>
        {buttonText || (isPopular ? 'Quero esse momento com meu filho' : 'Quero acesso agora')}
      </Button>
      <ul className="text-left w-full space-y-3 text-sm text-slate-600">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${isPopular ? 'text-premium-gold' : 'text-green-500'}`} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden mb-4">
      <button 
        className="flex justify-between items-center w-full p-5 text-left font-bold text-slate-800 focus:outline-none hover:bg-slate-50/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm md:text-base">{question}</span>
        {isOpen ? <ChevronUp size={20} className="text-premium-gold" /> : <ChevronDown size={20} className="text-premium-gold" />}
      </button>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-4 pb-4 text-slate-600 text-sm leading-relaxed"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

// --- Main App ---

const BOOKS = [
  { title: "A Criação", color: "bg-sky-400", image: "/eden.jpg" },
  { title: "Arca de Noé", color: "bg-emerald-400", image: "/arcadenoe.jpg" },
  { title: "Davi e Golias", color: "bg-amber-400", image: "/daviegolias.jpg" },
  { title: "Daniel na Cova", color: "bg-orange-400", image: "/covaleoes.jpg" },
  { title: "Nascimento de Jesus", color: "bg-violet-400", image: "/nascimento.jpg" },
  { title: "Milagres de Jesus", color: "bg-rose-400", image: "/milagresdejesus.jpg" },
  { title: "A Última Ceia", color: "bg-indigo-400", image: "/ultimaceia.jpg" },
  { title: "Ressurreição", color: "bg-cyan-400", image: "/ressurreicao.jpg" },
];

export default function App() {
  const [currentBookIndex, setCurrentBookIndex] = useState(0);
  const totalSlides = BOOKS.length;

  const nextSlide = () => {
    setCurrentBookIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentBookIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToOffer = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden">
      
      {/* SEÇÃO 1: A DOBRA DE CIMA (O IMPACTO) */}
      <Section className="hero bg-sky-50 relative overflow-hidden pt-10 md:pt-20" containerClassName="max-w-6xl mx-auto">
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper-fibers.png")' }}></div>
        
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] left-[5%] text-sky-300 opacity-40"
          >
            <Pencil size={48} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[15%] right-[10%] text-sky-300 opacity-40"
          >
            <Church size={64} />
          </motion.div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[15%] left-[10%] text-sky-300 opacity-40"
          >
            <Palette size={44} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, -15, 0], x: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[20%] right-[20%] text-sky-300 opacity-40"
          >
            <Brush size={40} />
          </motion.div>
          <motion.div 
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[35%] left-[2%] text-sky-300 opacity-30"
          >
            <Sun size={32} fill="currentColor" />
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-[5%] right-[35%] text-sky-300 opacity-30"
          >
            <Highlighter size={28} />
          </motion.div>
          <motion.div 
            animate={{ scale: [0.8, 1.1, 0.8], rotate: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-[55%] right-[8%] text-sky-300 opacity-40"
          >
            <Eraser size={36} />
          </motion.div>
          <motion.div 
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[8%] left-[35%] text-sky-300 opacity-30"
          >
            <Cloud size={52} fill="currentColor" />
          </motion.div>
          <motion.div 
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[40%] right-[40%] text-sky-300 opacity-30"
          >
            <Heart size={24} fill="currentColor" />
          </motion.div>
          <motion.div 
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            className="absolute top-[25%] left-[25%] text-sky-300 opacity-20"
          >
            <Star size={20} fill="currentColor" />
          </motion.div>
        </div>

        <div className="flex flex-col items-center text-center gap-12 relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-slate-900 mb-6 tracking-tight">
              <span className="font-serif font-extrabold block text-slate-800">Seu filho passa</span>
              <div className="relative inline-block -mt-2 md:-mt-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-sm shadow-sm -rotate-1 ml-1 border border-slate-100">
                <span className="text-slate-800 text-2xl md:text-3xl block font-serif font-bold tracking-tight">tempo demais no</span>
              </div>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF9D00] font-serif italic block text-6xl md:text-8xl lg:text-9xl drop-shadow-sm -mt-4 md:-mt-8 relative pb-2">
                celular?
                <motion.span 
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-8 text-amber-400"
                >
                  <Sparkles size={32} />
                </motion.span>
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-700 mb-4 leading-relaxed font-bold max-w-2xl mx-auto">
              Transforme o tempo de tela em aprendizado com Deus — sem brigas e sem telas
            </p>
            <p className="text-md md:text-lg text-slate-500 mb-10 font-medium">
              +35 atividades bíblicas para colorir, aprender e crescer
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative z-10 mb-12 max-w-2xl mx-auto"
            >
              <video 
                src="/header.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-auto drop-shadow-2xl border-8 border-white rounded-2xl shadow-2xl"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-sky-200/40 rounded-full blur-3xl -z-10" />
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={scrollToOffer} className="premium-btn w-full sm:w-auto text-lg px-12 py-5" pulsate={true}>
                Quero começar agora com meu filho
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-xs text-slate-500 font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-green-500" /> Acesso imediato (comece hoje)</div>
              <div className="flex items-center gap-1.5"><Printer size={18} className="text-sky-500" /> Imprima quantas vezes quiser</div>
              <div className="flex items-center gap-1.5"><Smartphone size={18} className="text-rose-500" /> Sem telas e sem distrações</div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SEÇÃO 2: O PROBLEMA (A DOR DA MÃE) */}
      <Section className="bg-white py-20">
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <h2 className="pain-section-h2 mb-6 text-slate-900 leading-tight">
            Você sente que seu filho está passando tempo demais no celular?
          </h2>
          <div className="w-16 h-1 bg-premium-gold mx-auto rounded-full mb-10"></div>
          <div className="space-y-4 text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
            <p>
              Hoje, as telas estão ocupando o tempo que poderia ensinar.
            </p>
            <p>
              Seu filho consome conteúdo todos os dias…
            </p>
            <p>
              mas não aprende o que realmente importa.
            </p>
            <p className="text-slate-900 font-bold">
              E isso, com o tempo, faz diferença.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: <Smartphone className="text-premium-blue" />, title: "Menos telas", desc: "Substitui o celular por algo que ensina." },
            { icon: <Heart className="text-premium-peach" />, title: "Mais conexão", desc: "Momentos reais entre você e seu filho." },
            { icon: <BookOpen className="text-premium-gold" />, title: "Valores desde cedo", desc: "Ensine o que realmente importa." }
          ].map((item, i, arr) => (
            <div key={i} className="premium-card p-8 text-center border border-slate-50 relative overflow-hidden pb-12">
              <div className="bg-premium-beige w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm relative z-10">
                {item.icon}
              </div>
              <h3 className="card-h3 mb-3 relative z-10">{item.title}</h3>
              <p className="card-p relative z-10">{item.desc}</p>
              <div className="absolute bottom-4 left-0 right-0 text-[10px] font-bold text-slate-200 uppercase tracking-[0.2em]">
                {i + 1} de {arr.length}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SEÇÃO 3: A SOLUÇÃO (O PRODUTO) */}
      <div className="relative">
        {/* Wave Divider */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>

        <Section className="bg-slate-50 py-24">
          <div className="text-center mb-16">
            <h2 className="section-title mb-6 text-slate-900">
              Uma forma simples de ensinar seu filho todos os dias 🎨
            </h2>
            <p className="standard-p max-w-2xl mx-auto font-bold text-slate-700">
              +35 atividades bíblicas do Gênesis ao Apocalipse
            </p>
            <p className="text-premium-blue font-black mt-2 uppercase tracking-widest text-sm">
              Imprima quantas vezes quiser
            </p>
          </div>

          <div className="text-center mb-8">
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Veja como seu filho vai aprender:</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { icon: "✨", text: "A Criação do Mundo" },
              { icon: "⛵", text: "A Arca de Noé" },
              { icon: "🦁", text: "Daniel na Cova" },
              { icon: "⛪", text: "Milagres de Jesus" }
            ].map((item, i, arr) => (
              <div key={i} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 border border-slate-100 relative overflow-hidden pb-8">
                <span className="text-2xl relative z-10">{item.icon}</span>
                <span className="font-bold text-sm text-slate-700 relative z-10">{item.text}</span>
                <div className="absolute bottom-1 right-3 text-[9px] font-bold text-slate-200 uppercase">
                  {i + 1} de {arr.length}
                </div>
              </div>
            ))}
          </div>

          {/* Carousel */}
          <div className="relative mb-12 px-4 md:px-12">
            <div className="overflow-hidden py-4">
              <motion.div 
                className="flex"
                animate={{ x: `-${currentBookIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {BOOKS.map((book, idx) => (
                  <div key={idx} className="min-w-full flex justify-center px-4">
                    <motion.div 
                      className="relative w-64 md:w-80 aspect-[3/4] rounded-[22px] overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1 shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-black/[0.03] group"
                    >
                      {/* Full Card Image - No overlays */}
                      <img 
                        src={book.image} 
                        alt={book.title} 
                        className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Minimalist Floating Labels */}
                      <div className="absolute bottom-4 left-4 flex flex-col items-start gap-1.5">
                        {/* Title Label */}
                        <div className="bg-white/85 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/20 shadow-sm">
                          <h3 className="font-serif text-[17px] font-medium text-[#222] leading-tight">
                            Exemplo real de atividade
                          </h3>
                        </div>
                        
                        {/* Subtext Label */}
                        <div className="bg-white/70 backdrop-blur-[2px] px-2 py-0.5 rounded-md ml-0.5 shadow-sm border border-white/10">
                          <span className="font-sans text-[10px] font-bold text-[#555] uppercase tracking-widest">
                            Seu filho vai aprender assim
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            <button onClick={prevSlide} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur p-3 rounded-full shadow-xl text-slate-800 hover:bg-white transition z-20 -ml-4 md:ml-4">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextSlide} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur p-3 rounded-full shadow-xl text-slate-800 hover:bg-white transition z-20 -mr-4 md:mr-4">
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="text-center mt-12">
            <Button onClick={scrollToOffer} className="premium-btn px-10 py-4 text-lg">
              Quero começar agora com meu filho
            </Button>
          </div>
        </Section>
      </div>

      {/* SEÇÃO NOVA: PROVA (VEJA NA PRÁTICA) */}
      <Section className="bg-white py-20 overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4 text-slate-900">Veja na prática</h2>
          <p className="standard-p">Imagens reais do material que seu filho vai receber</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-lg border-4 border-white">
            <img src="/pratica1.jpg" alt="Atividade Prática 1" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-lg border-4 border-white">
            <img src="/pratica2.jpg" alt="Atividade Prática 2" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-lg border-4 border-white">
            <img src="/pratica3.jpg" alt="Atividade Prática 3" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </Section>

      {/* SEÇÃO 4: OS BÔNUS (VALOR PERCEBIDO) */}
      <Section className="bg-premium-beige py-20">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4 text-slate-900">
            Comprando HOJE, você leva esses 2 Presentes Grátis:
          </h2>
          <p className="text-premium-gold font-bold uppercase tracking-widest text-xs">Oferta por tempo limitado</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: <Sparkles className="text-premium-gold" size={32} />,
              title: "Cards bíblicos para memorizar brincando",
              desc: "Ilustrações fofas em alta resolução para seu filho colecionar e aprender versículos.",
              tag: "VALOR: R$ 27,00"
            },
            {
              icon: <FileText className="text-premium-blue" size={32} />,
              title: "Guia simples de versículos para o dia a dia",
              desc: "Pequenas frases bíblicas para ele memorizar enquanto pinta cada história.",
              tag: "VALOR: R$ 15,00"
            }
          ].map((bonus, i, arr) => (
            <div key={i} className="premium-card p-8 border border-white relative overflow-hidden group pb-16">
              <div className="absolute top-0 right-0 bg-premium-gold/20 text-premium-dark px-4 py-1 rounded-bl-xl text-[10px] font-bold uppercase tracking-widest">GRÁTIS</div>
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500 relative z-10">{bonus.icon}</div>
              <h3 className="card-h3 mb-3 text-slate-900 relative z-10">{bonus.title}</h3>
              <p className="card-p leading-relaxed mb-4 relative z-10">{bonus.desc}</p>
              <p className="text-slate-300 text-[10px] font-bold line-through relative z-10">{bonus.tag}</p>
              <div className="absolute bottom-6 left-0 right-0 text-center text-[10px] font-bold text-premium-light-gray uppercase tracking-[0.2em]">
                Bônus {i + 1} de {arr.length}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SEÇÃO 5: A OFERTA (PREÇO) */}
      <Section id="oferta" className="bg-white py-24">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4 text-slate-900 uppercase tracking-tighter">
            Comece esse momento com seu filho hoje
          </h2>
          <p className="standard-p font-medium">Acesso imediato para começar ainda hoje</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto">
          <PriceCard 
            title="Começar agora"
            description="Receba os materiais e comece hoje mesmo"
            price="19,90"
            oldPrice="De R$ 47,00"
            buttonText="Quero começar agora"
            link="https://pay.cakto.com.br/4d84sgp_511773"
            features={[
              "+35 atividades bíblicas",
              "Acesso imediato",
              "Formato PDF A4",
              "Suporte via e-mail"
            ]}
          />
          <PriceCard 
            title="Experiência completa (Mais escolhido)"
            description="Tudo para criar momentos ainda mais especiais"
            price="29,90"
            oldPrice="De R$ 97,00"
            isPopular={true}
            badgeText="Mais escolhido pelas famílias"
            buttonText="Quero esse momento com meu filho"
            link="https://pay.cakto.com.br/32rgb96"
            features={[
              "+35 livros completos",
              "Todos os bônus exclusivos",
              "8 cards colecionáveis",
              "Guia de versículos",
              "Acesso vitalício"
            ]}
          />
        </div>

        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" referrerPolicy="no-referrer" />
            <img src="/visa.jpg" alt="Visa" className="h-8" referrerPolicy="no-referrer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" referrerPolicy="no-referrer" />
          </div>
        </div>
      </Section>

      {/* SEÇÃO 6: GARANTIA E FAQ */}
      <Section className="bg-premium-beige py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="premium-card p-10 border border-white">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <img 
                  src="/garantia.jpg" 
                  alt="Garantia de 7 Dias" 
                  className="w-32 h-32 object-contain floating-element"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h2 className="section-title text-slate-900 mb-2">Risco Zero!</h2>
                  <p className="text-lg font-bold text-slate-800 mb-4">
                    Teste por 7 dias.
                  </p>
                  <p className="standard-p">
                    Se não gostar, devolvemos seu dinheiro. Sem perguntas.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-premium-blue font-bold text-sm uppercase tracking-widest">
                <CheckCircle2 size={20} />
                <span>Satisfação Garantida ou seu Dinheiro de Volta</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="section-title text-slate-900 mb-8">Perguntas Frequentes</h2>
            <div className="space-y-4">
              <FAQItem 
                question="Como recebo?" 
                answer="Imediatamente no seu e-mail após a confirmação do pagamento." 
              />
              <FAQItem 
                question="Preciso imprimir?" 
                answer="Sim! Os arquivos são PDF em tamanho A4, perfeitos para qualquer impressora caseira." 
              />
              <FAQItem 
                question="Posso usar quantas vezes quiser?" 
                answer="Sim! O acesso é seu para sempre e você pode imprimir quantas vezes precisar." 
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-premium-dark text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <BookOpen className="text-premium-blue" />
            <span className="text-xl font-black tracking-tighter uppercase font-serif">Biblia Kids</span>
          </div>
          <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
            Transformando o tempo de tela em tempo de fé. A maior coleção de desenhos bíblicos do Brasil.
          </p>
          <div className="flex justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-premium-blue transition">Termos de Uso</a>
            <a href="#" className="hover:text-premium-blue transition">Privacidade</a>
            <a href="#" className="hover:text-premium-blue transition">Suporte</a>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 text-slate-600 text-[10px]">
            © 2026 Biblia Kids. Todos os direitos reservados.
          </div>
        </div>
      </footer>

    </div>
  );
}
