/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/// <reference types="vite/client" />

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Smartphone, 
  Layout, 
  Send, 
  ArrowRight, 
  CheckCircle2, 
  Github, 
  Twitter, 
  Instagram, 
  Linkedin,
  Menu,
  X,
  Sparkles,
  Clock,
  Globe,
  ArrowUp
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Hizmetler', href: '#services' },
    { name: 'Portfolyo', href: '#portfolio' },
    { name: 'Referanslar', href: '#testimonials' },
    { name: 'SSS', href: '#faq' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          VIBE<span className="text-emerald-500">DESIGN</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="px-5 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-emerald-500 hover:text-white transition-all"
          >
            Teklif Al
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a] border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-xl font-medium text-zinc-400"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact"
                className="w-full py-4 bg-emerald-500 text-white text-center font-bold rounded-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hemen İletişime Geç
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1] 
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-emerald-500/20 blur-[120px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{ 
          x: [-20, 20, -20],
          y: [-20, 20, -20]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full -z-10" 
      />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <Sparkles size={14} className="mr-2" /> AI Studio Destekli Gelecek
          </motion.span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight mb-8 leading-[0.95] break-words">
            Dijital Dünyada <br />
            <span className="text-gradient italic">Vibe'ını Yansıt</span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-2xl mb-12 leading-relaxed font-light">
            Sıradan değil, akılda kalıcı. AI Studio'nun hızı ve modern tasarımın estetiğiyle markanızı 1 haftada dijital zirveye taşıyoruz.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="w-full sm:w-auto px-10 py-5 bg-emerald-500 text-white font-bold rounded-2xl flex items-center justify-center hover:bg-emerald-400 transition-all group shadow-xl shadow-emerald-500/20"
            >
              Hemen Başlayalım <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              href="#portfolio"
              className="w-full sm:w-auto px-10 py-5 glass text-white font-bold rounded-2xl transition-all"
            >
              Portfolyoyu Keşfet
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-24 relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
              alt="Modern Web Design Showcase" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>
          {/* Floating badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center"><Zap size={20} /></div>
              <div className="text-left">
                <p className="text-[10px] text-zinc-500 uppercase font-bold">Teslimat</p>
                <p className="text-sm font-bold">7 İş Günü</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Layout className="text-emerald-500" size={32} />,
      title: "Modern Tasarım",
      description: "En güncel tasarım trendlerini kullanarak markanız için estetik ve profesyonel bir görünüm oluşturuyorum."
    },
    {
      icon: <Smartphone className="text-emerald-500" size={32} />,
      title: "Mobil Uyumlu",
      description: "Tüm cihazlarda (telefon, tablet, masaüstü) kusursuz çalışan 'responsive' yapılar kuruyorum."
    },
    {
      icon: <Zap className="text-emerald-500" size={32} />,
      title: "Hızlı Teslimat",
      description: "AI Studio'nun gücüyle projelerinizi kaliteden ödün vermeden sadece 1 hafta içinde teslim ediyorum."
    },
    {
      icon: <Globe className="text-emerald-500" size={32} />,
      title: "SEO Dostu",
      description: "Arama motorlarında görünürlüğünüzü artıracak teknik altyapı ve hız optimizasyonları yapıyorum."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Neler Sunuyorum?</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">İhtiyacınıza özel çözümlerle dijital dünyadaki yerinizi sağlamlaştırın.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl glass hover:border-emerald-500/30 transition-all"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "E-Ticaret Deneyimi", category: "Modern Shop", img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2000&auto=format&fit=crop" },
    { title: "Minimalist Portfolyo", category: "Artist Showcase", img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop" },
    { title: "SaaS Arayüzü", category: "Tech Platform", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop" },
    { title: "Kurumsal Vizyon", category: "Business", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop" },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Seçkin Projeler</h2>
            <p className="text-zinc-500 text-lg">Dijital dünyada iz bırakan modern çalışmalarım.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-8 shadow-2xl shadow-black/50">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-emerald-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">{project.category}</p>
                  <h3 className="text-3xl font-bold transition-colors">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmet Yılmaz",
      role: "CEO, TechStart",
      content: "Vibe Design ile çalışmak harikaydı. Sitemizi tam 1 haftada teslim aldık ve sonuç beklediğimizden çok daha şık oldu.",
      avatar: "https://picsum.photos/seed/person1/100/100"
    },
    {
      name: "Selin Kaya",
      role: "Pazarlama Müdürü, Bloom",
      content: "Mobil uyumluluk bizim için çok önemliydi. Her cihazda kusursuz çalışan, modern bir arayüz hazırladılar.",
      avatar: "https://picsum.photos/seed/person2/100/100"
    },
    {
      name: "Can Demir",
      role: "Freelance Fotoğrafçı",
      content: "Kişisel portfolyom için tam istediğim minimalist ve etkileyici tasarımı buldum. Teşekkürler!",
      avatar: "https://picsum.photos/seed/person3/100/100"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Müşteri Yorumları</h2>
          <p className="text-zinc-500">Birlikte çalıştığımız markaların deneyimleri.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl glass border border-white/5"
            >
              <div className="flex items-center mb-6">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full mr-4" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-zinc-500">{t.role}</p>
                </div>
              </div>
              <p className="text-zinc-400 italic text-sm leading-relaxed">"{t.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Gerçekten 1 haftada teslim ediyor musunuz?",
      a: "Evet! AI Studio'nun sağladığı hız ve profesyonel iş akışımız sayesinde, içeriğiniz hazır olduğu sürece 7 iş günü içinde sitenizi yayına alıyoruz."
    },
    {
      q: "Sitem mobil uyumlu olacak mı?",
      a: "Kesinlikle. Hazırladığımız tüm web siteleri telefon, tablet ve masaüstü cihazlarda kusursuz görünecek şekilde tasarlanır."
    },
    {
      q: "Tasarım sürecine müdahale edebilir miyim?",
      a: "Tabii ki. Tasarım aşamasında sizinle sürekli iletişim halinde kalıyor ve onayınız olmadan bir sonraki adıma geçmiyoruz."
    },
    {
      q: "SEO çalışmaları yapıyor musunuz?",
      a: "Evet, her projenin temel SEO ayarlarını (başlıklar, açıklamalar, hız optimizasyonu) standart olarak yapıyoruz."
    }
  ];

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Sıkça Sorulan Sorular</h2>
          <p className="text-zinc-500">Aklınıza takılan soruların cevapları burada.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl glass border border-white/5 overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold">{faq.q}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  className="text-emerald-500"
                >
                  <X size={20} className={openIndex === i ? "" : "rotate-45"} />
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="p-6 pt-0 text-zinc-400 text-sm leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { icon: <Layout size={24} />, title: "Planlama", desc: "İhtiyaçlarınızı analiz edip yol haritasını çıkarıyoruz." },
    { icon: <Sparkles size={24} />, title: "Tasarım", desc: "Modern ve markanıza uygun arayüzleri hazırlıyorum." },
    { icon: <Zap size={24} />, title: "Geliştirme", desc: "AI Studio ile hızlı ve hatasız kodlama sürecini tamamlıyorum." },
    { icon: <CheckCircle2 size={24} />, title: "Teslimat", desc: "1 hafta içinde sitenizi yayına hazır halde teslim ediyorum." }
  ];

  return (
    <section id="process" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">1 Haftada Teslim Süreci</h2>
          <p className="text-zinc-500">Hızlı ama kaliteli bir sonuç için izlediğim adımlar.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Kurumsal Web Sitesi',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID || "xqeyplne";
    
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', type: 'Kurumsal Web Sitesi', message: '' });
      } else {
        const data = await response.json();
        alert(data.error || "Bir hata oluştu, lütfen tekrar deneyin.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Mesaj gönderilemedi. Lütfen internet bağlantınızı kontrol edin.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-3xl overflow-hidden flex flex-col lg:flex-row">
          <div className="p-12 lg:w-1/2 bg-emerald-600 text-white">
            <h2 className="text-4xl font-display font-bold mb-6">Projenizi Başlatalım</h2>
            <p className="text-white/90 mb-12 text-lg leading-relaxed">
              Hayalinizdeki web sitesini gerçeğe dönüştürmek için bir mesaj uzağınızdayım. Hemen iletişime geçin, 1 hafta içinde sitenizi teslim alın.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-black/10">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs text-emerald-100 uppercase font-bold tracking-wider mb-1">Hızlı Teslimat</p>
                  <p className="text-xl font-bold">Ortalama 7 İş Günü</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-black/10">
                  <Send size={24} />
                </div>
                <div>
                  <p className="text-xs text-emerald-100 uppercase font-bold tracking-wider mb-1">E-posta</p>
                  <p className="text-xl font-bold">uzunerkuzey2011@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all" aria-label="Linkedin"><Linkedin size={20} /></a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all" aria-label="Github"><Github size={20} /></a>
            </div>
          </div>

          <div className="p-12 lg:w-1/2 bg-zinc-900/50 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase">Ad Soyad</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase">E-posta</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Proje Türü</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors appearance-none"
                    >
                      <option className="bg-zinc-900">Kurumsal Web Sitesi</option>
                      <option className="bg-zinc-900">E-Ticaret</option>
                      <option className="bg-zinc-900">Kişisel Portfolyo</option>
                      <option className="bg-zinc-900">Diğer</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Mesajınız</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Projenizden kısaca bahsedin..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <button 
                    disabled={isLoading}
                    type="submit" 
                    className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all flex items-center justify-center disabled:opacity-50"
                  >
                    {isLoading ? "Gönderiliyor..." : "Mesaj Gönder"} <Send size={18} className="ml-2" />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold">Mesajınız Alındı!</h3>
                  <p className="text-zinc-400">En kısa sürede sizinle iletişime geçeceğim.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-emerald-500 font-bold hover:underline"
                  >
                    Yeni Mesaj Gönder
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-display font-bold tracking-tighter">
          VIBE<span className="text-emerald-500">DESIGN</span>
        </div>
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} VibeDesign. Tüm hakları saklıdır. AI Studio ile güçlendirilmiştir.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <Process />
      <FAQ />
      <Contact />
      <Footer />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[110] w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all"
            aria-label="Yukarı Çık"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
