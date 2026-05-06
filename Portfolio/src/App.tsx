/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, FormEvent } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  BrainCircuit, 
  Terminal, 
  ChevronRight, 
  Menu, 
  X,
  Cpu,
  LineChart,
  Layers,
  Send
} from 'lucide-react';

// --- Components ---

const BackgroundEffect = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <motion.div 
      animate={{
        x: [0, 100, 0],
        y: [0, 50, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-blue/10 blur-[120px]"
    />
    <motion.div 
      animate={{
        x: [0, -80, 0],
        y: [0, 100, 0],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-purple/10 blur-[120px]"
    />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-100" />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass border-b border-white/10 shadow-2xl' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#hero"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-extrabold tracking-tighter"
        >
          <span className="text-white">LUCKY</span>
          <span className="text-accent-blue">.</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`text-sm font-medium transition-colors relative group ${activeSection === link.id ? 'text-white' : 'text-text-secondary hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-accent-blue transition-all duration-300 ${activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-text-secondary hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection = () => {
  const text = "AI & Data Science Enthusiast";
  const [displayText, setDisplayText] = useState("");
  const [currIndex, setCurrIndex] = useState(0);

  useEffect(() => {
    if (currIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currIndex]);
        setCurrIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currIndex]);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-6 relative pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <motion.div 
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-accent-blue/30 text-accent-blue text-xs font-bold tracking-widest uppercase mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Cpu size={14} className="animate-pulse" />
          Ready for Innovation
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tight text-white mb-6">
          I'm <span className="text-gradient">Lucky Jangid</span>
        </h1>
        
        <p className="text-xl md:text-3xl text-text-secondary font-medium h-10 mb-8 items-center flex justify-center">
          {displayText}
          <motion.span 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-[3px] h-8 bg-accent-blue ml-2"
          />
        </p>

        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          2nd Year B.Tech CSE Student at <span className="text-white font-semibold">JECRC University</span>. Specializing in AI & Data Science and building intelligent systems to solve real-world problems.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-accent-blue text-white rounded-xl font-bold shadow-lg shadow-accent-blue/20 flex items-center justify-center gap-2"
          >
            View Projects
            <ChevronRight size={20} />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass text-white rounded-xl font-bold border border-white/20 flex items-center justify-center gap-2"
          >
            Contact Me
          </motion.a>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-secondary opacity-50"
      >
        <div className="w-[2px] h-12 bg-linear-to-b from-accent-blue to-transparent rounded-full mx-auto" />
        <span className="text-[10px] uppercase tracking-widest mt-2 block">Scroll</span>
      </motion.div>
    </section>
  );
};

const AboutSection = () => (
  <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-8">
          About <span className="text-accent-blue">Me</span>
        </h2>
        <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
          <p>
            I am a <span className="text-white font-semibold">2nd-year B.Tech Student</span> at 
            <span className="text-white font-semibold"> JECRC University</span>, Jaipur, specializing in AI and Data Science. 
            Currently maintaining a <span className="text-white font-semibold">CGPA of 8.15</span>, I am passionate about data-driven problem solving.
          </p>
          <p>
            My technical focus includes mastering Python, Java, and Machine Learning. I have hands-on experience developing projects in fast-paced environments, 
            blending technical expertise with adaptability to create high-performance solutions.
          </p>
          <p>
            Beyond coding, I'm an active participant in hackathons and a Trailblazer Mountaineer on Salesforce. 
            My goal is to leverage my skills in AI & Data Science to build intelligent systems that drive real-world impact.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative px-12"
      >
        <div className="aspect-square glass rounded-3xl p-8 relative z-10 overflow-hidden flex flex-col items-center justify-center text-center">
          <div className="absolute inset-0 bg-linear-to-br from-accent-blue/20 to-accent-purple/20" />
          <div className="relative z-20">
            <BrainCircuit className="text-accent-blue w-20 h-20 mb-6 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">AI & Data Science</h3>
            <p className="text-text-secondary">Transforming data into actionable intelligence through machine learning.</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full bg-accent-blue/10 rounded-3xl -rotate-6 scale-95 blur-sm" />
        <div className="absolute top-0 right-0 w-full h-full bg-accent-purple/10 rounded-3xl rotate-3 scale-100 blur-sm" />
      </motion.div>
    </div>
  </section>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Terminal className="text-accent-blue" />,
      skills: ["Python", "Java", "C++", "SQL"]
    },
    {
      title: "Data Science",
      icon: <LineChart className="text-accent-purple" />,
      skills: ["Feature Engineering", "Pandas", "NumPy", "Scikit-Learn"]
    },
    {
      title: "Web & Core",
      icon: <Code2 className="text-accent-blue" />,
      skills: ["HTML", "CSS", "JS Basics", "Salesforce"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-secondary-bg/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Core <span className="text-accent-purple">Skills</span></h2>
          <p className="text-text-secondary max-w-2xl mx-auto">Leveraging a diverse tech stack to build intelligent and responsive digital solutions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-accent-blue/30 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 rounded-lg bg-white/5 text-sm font-medium border border-white/5 hover:bg-white/10 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "JECRC Study Portal",
      desc: "Responsive web platform centralizing student resources. Built in a fast-paced hackathon environment.",
      tech: ["HTML", "CSS", "Hackathon"],
      icon: <Layers className="text-accent-blue" />,
      link: "#"
    },
    {
      title: "House Price Prediction",
      desc: "ML model for predicting Bangalore house prices. Achieved 84% accuracy via advanced feature engineering.",
      tech: ["Python", "Pandas", "NumPy", "Scikit"],
      icon: <Database className="text-accent-purple" />,
      link: "https://github.com/luckyjangid089/Bangalore-House-Price-Prediction-"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Featured <span className="text-accent-blue">Work</span></h2>
          <p className="text-text-secondary max-w-xl">A selection of my recent explorations in AI and scalable software engineering.</p>
        </div>
        <a href="https://github.com/luckyjangid089" target="_blank" rel="noopener noreferrer" className="text-accent-blue font-bold flex items-center gap-2 hover:underline">
          View GitHub Archives <ChevronRight size={20} />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative h-full glass-dark rounded-3xl p-8 border border-white/5 overflow-hidden"
          >
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ExternalLink className="text-text-secondary hover:text-white transition-colors" size={20} />
            </a>
            
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-accent-blue/20 transition-colors">
              {project.icon}
            </div>
            
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent-blue transition-colors">{project.title}</h3>
            <p className="text-text-secondary mb-8 leading-relaxed">
              {project.desc}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((t) => (
                <span key={t} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/5 text-text-secondary rounded">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      title: "B.Tech (AI & Data Science)",
      company: "JECRC University, Jaipur",
      date: "2024 - 2028 (Expected)",
      desc: "Relevant coursework in Data Structures, Algorithms, and ML. Current CGPA: 8.15."
    },
    {
      title: "Class XII (CBSE Board)",
      company: "Mangal Newton School",
      date: "2024",
      desc: "Graduated with 78% focusing on Science and Computer Science core subjects."
    },
    {
      title: "Certifications",
      company: "IBM & Salesforce",
      date: "2024 - 2025",
      desc: "IBM 'Python for Data Science' certified. Salesforce Trailhead 'Trailblazer Mountaineer'."
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-secondary-bg/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-16 text-center">Journey & <span className="text-accent-purple">Awards</span></h2>
        
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 relative"
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-accent-blue glow-blue" />
                {i !== experiences.length - 1 && <div className="w-[2px] h-full bg-linear-to-b from-accent-blue to-transparent mt-2" />}
              </div>
              <div className="pb-8">
                <span className="text-accent-blue text-sm font-bold tracking-widest">{exp.date}</span>
                <h3 className="text-2xl font-bold mt-1">{exp.title}</h3>
                <p className="text-text-secondary font-medium mb-3">{exp.company}</p>
                <p className="text-text-secondary leading-relaxed max-w-2xl">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name) newErrors.name = "Name is required";
    if (!formState.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formState.email)) newErrors.email = "Invalid email format";
    if (!formState.message) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus('sending');
    
    try {
      // Using Formspree API for real email integration
      const response = await fetch("https://formspree.io/f/xwkknnlk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `New Portfolio Message from ${formState.name}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus('error');
    }
    
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-8">Get In <span className="text-accent-blue">Touch</span></h2>
          <p className="text-xl text-text-secondary mb-12">
            Currently looking for internship opportunities and research collaborations. 
            Have a question or just want to say hi? My inbox is always open.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-text-secondary hover:text-white transition-colors cursor-pointer group">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-xl group-hover:bg-accent-blue/20">
                <Mail size={20} className="text-accent-blue" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-50">Email</p>
                <p className="font-medium">ljangid598@gmail.com</p>
              </div>
            </div>
            <a href="https://www.linkedin.com/in/lucky-jangid-433452231" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-secondary hover:text-white transition-colors cursor-pointer group">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-xl group-hover:bg-accent-blue/20">
                <Linkedin size={20} className="text-accent-blue" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-50">LinkedIn</p>
                <p className="font-medium">linkedin.com/in/lucky-jangid</p>
              </div>
            </a>
            <a href="https://github.com/luckyjangid089" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-secondary hover:text-white transition-colors cursor-pointer group">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-xl group-hover:bg-accent-blue/20">
                <Github size={20} className="text-accent-blue" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-50">GitHub</p>
                <p className="font-medium">github.com/luckyjangid089</p>
              </div>
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark p-10 rounded-3xl border-white/5"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Full Name</label>
              <input 
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
                className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-xl px-5 py-3 focus:outline-none focus:border-accent-blue transition-colors`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Email Address</label>
              <input 
                value={formState.email}
                onChange={e => setFormState({...formState, email: e.target.value})}
                className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-xl px-5 py-3 focus:outline-none focus:border-accent-blue transition-colors`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Your Message</label>
              <textarea 
                rows={4}
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                className={`w-full bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-xl px-5 py-3 focus:outline-none focus:border-accent-blue transition-colors resize-none`}
                placeholder="How can I help you?"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            
            <motion.button
              disabled={status === 'sending'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-colors ${
                status === 'success' ? 'bg-green-500 text-white' : 
                status === 'error' ? 'bg-red-500 text-white' : 
                'bg-accent-blue text-white'
              }`}
            >
              {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : status === 'error' ? 'Error! Try again' : (
                <>
                  Connect with Lucky
                  <Send size={18} />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-2xl font-display font-extrabold tracking-tighter">
        LUCKY<span className="text-accent-blue">.</span>
      </div>
      <p className="text-text-secondary text-sm">
        &copy; {new Date().getFullYear()} Designed & Developed by Lucky Jangid. All rights reserved.
      </p>
      <div className="flex gap-6">
        <a href="https://github.com/luckyjangid089" target="_blank" rel="noopener noreferrer">
          <Github className="text-text-secondary hover:text-white cursor-pointer" size={20} />
        </a>
        <a href="https://www.linkedin.com/in/lucky-jangid-433452231" target="_blank" rel="noopener noreferrer">
          <Linkedin className="text-text-secondary hover:text-white cursor-pointer" size={20} />
        </a>
        <a href="mailto:ljangid598@gmail.com">
          <Mail className="text-text-secondary hover:text-white cursor-pointer" size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative selection:bg-accent-blue/30 selection:text-accent-blue">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent-blue z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <BackgroundEffect />
      <Navbar />
      
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      
      <Footer />
    </main>
  );
}
