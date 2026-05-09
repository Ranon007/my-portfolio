import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Youtube, 
  Search, 
  MapPin, 
  Mail, 
  Phone, 
  Facebook, 
  Linkedin, 
  Instagram, 
  ArrowRight, 
  CheckCircle2, 
  Briefcase, 
  Users, 
  Award,
  ChevronRight,
  Menu,
  X,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold tracking-tighter">
          SOURAB<span className="text-primary">.DATTA</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => window.location.href = 'mailto:developersourab@gmail.com'}
            className="px-5 py-2 bg-primary hover:bg-blue-600 text-white rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-slate-200">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-300 py-2 border-b border-slate-800"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.location.href = '#contact';
              }}
              className="mt-4 w-full py-3 bg-primary text-white rounded-xl font-bold"
            >
              Get a Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const phrases = ['Freelance Digital Marketer', 'SEO Optimization Specialist', 'YouTube Growth Expert', 'Local SEO Consultant'];
  const typingSpeed = isDeleting ? 50 : 100;
  
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        const nextText = isDeleting 
          ? currentPhrase.substring(0, displayText.length - 1)
          : currentPhrase.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  const stats = [
    { label: 'Projects Completed', value: 50, suffix: '+' },
    { label: 'Happy Clients', value: 30, suffix: '+' },
    { label: 'Years Experience', value: 5, suffix: '+' },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest leading-none">Available for new projects</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6 leading-[1.1]">
            <span className="text-gradient">Ranked Your Business On Top With My Strategy</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-8 max-w-lg min-h-[1.5em] font-mono border-r-2 border-primary animate-pulse w-fit pr-2">
            {displayText}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button 
              onClick={() => window.location.href = '#contact'}
              className="px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold transition-all hover:scale-105 shadow-lg shadow-primary/20"
            >
              Get Started
            </button>
            <button 
              onClick={() => window.location.href = '#portfolio'}
              className="px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-xl font-bold transition-all"
            >
              View Work
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <h3 className="text-3xl font-display font-bold text-white">
                  {stat.value}{stat.suffix}
                </h3>
                <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden aspect-square max-w-md mx-auto border-2 border-slate-800/50 group">
            <img 
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=800" 
              alt="Sourab Datta" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-2xl flex items-center gap-4 border-white/5">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                <Award size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-none">Top Rated Expert</p>
                <p className="text-xs text-slate-400 mt-1">Verified Digital Marketer</p>
              </div>
            </div>
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-primary/20 rounded-full animate-spin-slow pointer-events-none" />
          <div className="absolute top-10 right-10 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl font-display font-bold">About <span className="text-primary">Sourab Datta</span></h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              I am a dedicated Freelance Digital Marketer with over 5 years of experience in helping brands grow their online presence. My approach combines data-driven strategies with creative execution to deliver measurable results.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Whether it's scaling a YouTube channel from zero to thousands of subscribers, ranking local businesses on the first page of Google, or performing deep technical SEO audits for enterprises, I bring specialized expertise to every project.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {[
                "Data-Driven Strategy",
                "Results Oriented",
                "Transparent Reporting",
                "24/7 Support Support",
                "Custom Solutions",
                "Market Research"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="text-primary" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            <div className="glass p-6 md:p-8 rounded-3xl border-blue-500/20 flex flex-col justify-center text-center">
              <h4 className="text-primary font-bold text-3xl mb-1">98%</h4>
              <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-wider">Success Rate</p>
            </div>
            <div className="bg-primary/10 border border-primary/20 p-6 md:p-8 rounded-3xl flex flex-col justify-center text-center">
              <h4 className="text-white font-bold text-3xl mb-1">500+</h4>
              <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-wider">Campaigns Ran</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 p-6 md:p-8 rounded-3xl flex flex-col justify-center text-center">
              <h4 className="text-white font-bold text-3xl mb-1">1M+</h4>
              <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-wider">Traffic Generated</p>
            </div>
            <div className="glass p-6 md:p-8 rounded-3xl border-indigo-500/20 flex flex-col justify-center text-center">
              <h4 className="text-indigo-400 font-bold text-3xl mb-1">24/7</h4>
              <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-wider">Client Support</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Website SEO', level: 95 },
    { name: 'YouTube Growth', level: 90 },
    { name: 'Local SEO', level: 88 },
    { name: 'Keyword Research', level: 92 },
    { name: 'Google Ads', level: 85 },
    { name: 'Content Marketing', level: 80 },
  ];

  const tools = [
    { name: 'Ahrefs', icon: 'https://api.iconify.design/simple-icons:ahrefs.svg?color=%233B82F6' },
    { name: 'SEMrush', icon: 'https://api.iconify.design/simple-icons:semrush.svg?color=%23FF642D' },
    { name: 'Analytics', icon: 'https://api.iconify.design/simple-icons:googleanalytics.svg?color=%23E37400' },
    { name: 'YouTube', icon: 'https://api.iconify.design/simple-icons:youtube.svg?color=%23FF0000' },
    { name: 'GSC', icon: 'https://api.iconify.design/simple-icons:googlesearchconsole.svg?color=%234285F4' },
    { name: 'Canva', icon: 'https://api.iconify.design/simple-icons:canva.svg?color=%2300C4CC' },
  ];

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Mastery & <span className="text-primary">Toolkit</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Leveraging industry-leading tools and proven technical skills to drive growth and outperform competitors in the digital landscape.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="text-primary" size={20} />
              Core Proficiencies
            </h3>
            {skills.map((skill, i) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">{skill.name}</span>
                  <span className="text-primary font-mono">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-gradient-to-r from-primary to-blue-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <CheckCircle2 className="text-primary" size={20} />
              Professional Stack
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tools.map((tool, i) => (
                <motion.div 
                  key={tool.name}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group border-slate-800/20"
                >
                  <div className="w-12 h-12 mb-4 p-3 bg-slate-950 rounded-xl group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                    <img 
                      src={tool.icon} 
                      alt={tool.name} 
                      className="w-full h-full object-contain" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">{tool.name}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-10 p-8 glass rounded-[2rem] border-dashed border-slate-700 bg-slate-900/10">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex -space-x-4 flex-shrink-0">
                  {[
                    "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
                  ].map((url, i) => (
                    <img 
                      key={i} 
                      src={url} 
                      className="w-14 h-14 rounded-full border-4 border-slate-950 object-cover shadow-2xl relative" 
                      style={{ zIndex: 10 - i }}
                      alt="Verified Client" 
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-base text-slate-300 font-medium leading-relaxed max-w-sm mx-auto md:mx-0">
                    Trusted by brands worldwide with <span className="text-primary font-bold">5+ years</span> of multi-industry experience using these leading marketing platforms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "YouTube Growth",
      desc: "Comprehensive strategy including video SEO, thumbnail optimization, and audience retention tactics to scale your influence.",
      icon: <Youtube className="text-red-500" />,
      features: ["YouTube SEO", "Keyword Research", "CTR & retention Increase", "Channel Optimization"],
      color: "border-red-500/20 hover:border-red-500/50 bg-red-500/5"
    },
    {
      title: "Website SEO",
      desc: "Robust on-page and technical SEO frameworks designed to improve organic rankings and drive sustainable long-term traffic.",
      icon: <Search className="text-blue-500" />,
      features: ["On-Page SEO", "Off-Page SEO", "Technical SEO", "Keyword Research"],
      color: "border-blue-500/20 hover:border-blue-500/50 bg-blue-500/5"
    },
    {
      title: "Local SEO",
      desc: "Dominating local search results by optimizing Google My Business and managing citations to bring customers to your door.",
      icon: <MapPin className="text-green-500" />,
      features: ["GMB Optimization", "Review Management", "Local Citations", "NAP Consistency"],
      color: "border-green-500/20 hover:border-green-500/50 bg-green-500/5"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Core <span className="text-primary">Services</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Tailored digital marketing solutions designed to solve specific business challenges and accelerate growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2.5rem] border ${s.color} transition-all duration-300 group`}
            >
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-8 border-white/5">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">{s.desc}</p>
              
              <ul className="space-y-4 mb-10">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                    <CheckCircle2 size={16} className="text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => window.location.href = '#contact'}
                className="w-full py-4 glass rounded-2xl text-sm font-bold flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-all border-white/5"
              >
                Learn More <ChevronRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "E-Commerce SEO Campaign", category: "SEO", img: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800" },
    { title: "Gaming Channel Growth", category: "YouTube", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" },
    { title: "Real Estate Local SEO", category: "Local SEO", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" },
    { title: "SaaS Backlink Strategy", category: "Whitehat SEO", img: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=800" },
    { title: "Educational YouTube Scaling", category: "YouTube", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" },
    { title: "Medical Practice GMB", category: "Local SEO", img: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
            <p className="text-slate-400 max-w-xl">Take a look at some of the recent success stories we've built for our clients.</p>
          </div>
          <button className="px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
            View All Work
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2rem] overflow-hidden aspect-[4/5]"
            >
              <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-x-6 bottom-6 p-6 glass rounded-2xl border-white/10 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-xs font-mono text-primary uppercase mb-2 block tracking-widest">{p.category}</span>
                <h4 className="text-xl font-display font-bold mb-4">{p.title}</h4>
                <button className="inline-flex items-center gap-2 text-sm font-bold text-white group/btn">
                  View Case Study <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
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
    { name: "John Smith", role: "CEO, TechFlow", text: "Sourab transformed our organic presence. Our leads increased by 40% in just 3 months. Highly recommended for any serious business.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" },
    { name: "Sarah Jenkins", role: "YouTuber (200k+ Subs)", text: "The strategy Sourab implemented for my channel completely changed the game. Retention is up, and I finally understood how the algorithm works.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
    { name: "Michael Cheng", role: "Owner, Local Clinic", text: "Best local SEO specialist I've worked with. We're now ranking #1 for all our major keywords in the city.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" },
    { name: "Emily Watson", role: "Marketing Director", text: "Incredible attention to detail. Our technical SEO audit was deep and the implementation was flawless.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" },
    { name: "David Miller", role: "E-comm Founder", text: "The organic growth we've seen is sustainable. Sourab doesn't use shortcuts, just solid strategy.", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" },
    { name: "Jessica Lee", role: "Content Creator", text: "My YouTube channel finally started getting recommended. The thumbnail strategy is a life saver!", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200" },
    { name: "Robert Wilson", role: "SEO Agency Lead", text: "We outsource our complex technical tasks to Sourab. He is reliable and technically very superior.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200" },
    { name: "Sophia Martinez", role: "Real Estate Agent", text: "Ranking #1 in map pack for my area was my goal, and Sourab delivered exactly that in record time.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Client <span className="text-primary font-mono tracking-tighter">Feedback</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Real success stories from business owners and content creators world wide.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass p-6 rounded-3xl border-white/5 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-yellow-500 text-xs">★</span>
                ))}
              </div>
              <p className="text-slate-400 text-sm italic mb-6 leading-relaxed flex-grow">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-primary/20" />
                <div>
                  <h4 className="font-bold text-white text-sm leading-tight">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent. Sourab will get back to you shortly.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24" aria-label="Contact Section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-6">Let's Rank <span className="text-primary">Together.</span></h2>
            <p className="text-slate-400 text-lg mb-10">
              Ready to take your digital presence to the next level? Fill out the form or reach out directly via WhatsApp for a quick consultation.
            </p>

            <div className="space-y-8 mb-12">
              <a href="mailto:developersourab@gmail.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-lg font-bold text-slate-300">developersourab@gmail.com</p>
                </div>
              </a>
              <a href="https://wa.me/8801727094419" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-green-500 group-hover:text-white">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-lg font-bold text-slate-300">+880 1727-094419</p>
                </div>
              </a>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Available Hours</p>
                  <p className="text-lg font-bold text-slate-300">Mon - Fri (9 AM - 6 PM)</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href="https://www.facebook.com/Itz.SouRab.007" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Facebook size={20} /></a>
              <a href="https://www.linkedin.com/in/sourab-datta007/" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"><Linkedin size={20} /></a>
              <a href="https://www.instagram.com/_sourab_007_/" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors"><Instagram size={20} /></a>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-slate-700" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-slate-700" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-slate-700 resize-none" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                   className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group"
                >
                  Send Inquiry <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
                </button>
              </form>
            </div>
            
            {/* Background blob */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <a href="#" className="text-3xl font-display font-bold tracking-tighter mb-8 block">
          SOURAB<span className="text-primary">.DATTA</span>
        </a>
        
        <div className="flex gap-8 mb-12">
          <a href="https://www.facebook.com/Itz.SouRab.007" className="text-slate-400 hover:text-blue-500 transition-colors">
            <Facebook size={24} />
          </a>
          <a href="https://www.linkedin.com/in/sourab-datta007/" className="text-slate-400 hover:text-blue-700 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="https://www.instagram.com/_sourab_007_/" className="text-slate-400 hover:text-pink-500 transition-colors">
            <Instagram size={24} />
          </a>
          <a href="mailto:developersourab@gmail.com" className="text-slate-400 hover:text-primary transition-colors">
            <Mail size={24} />
          </a>
        </div>

        <div className="w-full h-px bg-slate-900 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 text-slate-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} Sourab Datta. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Floating Call to Action for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a 
          href="https://wa.me/8801727094419" 
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 text-white animate-bounce"
        >
          <MessageSquare size={28} />
        </a>
      </div>
    </div>
  );
}
