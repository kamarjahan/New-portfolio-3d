"use client";

import React, { useState, useEffect } from 'react';
import { 
  Download, Send, Linkedin, Github, Instagram, Mail, 
  ExternalLink, CheckCircle, Loader2, Award, Menu, X, FileText, 
  XCircle, Moon, Sun, Facebook, Twitter, Music, Map, Terminal, BrainCircuit, Wallet, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

import { db } from '../firebase'; 
import { collection, addDoc, getDocs, serverTimestamp, orderBy, query } from 'firebase/firestore';
import MarketTicker from '../components/MarketTicker';
import { ThreeDCard } from '../components/ui/ThreeDCard';
import { ThreeDButton } from '../components/ui/ThreeDButton';

interface Project {
  id: string;
  title: string;
  desc: string;
  tech: string;
  imageUrl?: string;
  link?: string;
}

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

interface RoadmapItem {
  id: string;
  title: string;
  org: string;
  year: string;
  status: string;
}

export default function Portfolio() {
  const [text, setText] = useState('');
  const fullText = "Finance Student. Tech Enthusiast. Digital Innovator.";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Data States
  const [projects, setProjects] = useState<Project[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>([]);

  // Modals State
  const [requestModal, setRequestModal] = useState<string | null>(null); 
  const [showBizCard, setShowBizCard] = useState(false);
  
  const [contactInfo, setContactInfo] = useState('');
  const [reqStatus, setReqStatus] = useState('idle');

  // Contact Form
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    // Typewriter effect
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 80);

    // Fetch Data
    const fetchAll = async () => {
      try {
        const projSnap = await getDocs(collection(db, "projects"));
        setProjects(projSnap.docs.map(d => ({ id: d.id, ...d.data() } as Project)));

        const achieveSnap = await getDocs(collection(db, "achievements"));
        setAchievements(achieveSnap.docs.map(d => ({ id: d.id, ...d.data() } as Achievement)));

        const roadSnap = await getDocs(collection(db, "roadmap"));
        setRoadmap(roadSnap.docs.map(d => ({ id: d.id, ...d.data() } as RoadmapItem)));
      } catch (e) {
        console.error("Error fetching data", e);
      }
    };

    fetchAll();

    return () => clearInterval(typing);
  }, []);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReqStatus('loading');
    try {
      await addDoc(collection(db, "cert_requests"), {
        achievement: requestModal,
        contact: contactInfo,
        timestamp: serverTimestamp()
      });
      setReqStatus('success');
      setTimeout(() => {
        setReqStatus('idle');
        setRequestModal(null);
        setContactInfo('');
      }, 2000);
    } catch (error) { setReqStatus('error'); }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => 
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, "messages"), { ...formData, timestamp: serverTimestamp() });
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) { setStatus('error'); }
  };

  return (
    <main className="min-h-screen bg-slate-dark text-white overflow-x-hidden relative selection:bg-gold selection:text-oxford">
      
      <div className="fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent z-[100] opacity-50"></div>

      <MarketTicker onShowID={() => setShowBizCard(true)} />

      {/* --- BIZ CARD MODAL --- */}
      <AnimatePresence>
        {showBizCard && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.5, rotateY: 90 }} 
              animate={{ scale: 1, rotateY: 0 }} 
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-slate-card rounded-2xl border border-gold/30 shadow-[0_0_50px_rgba(197,160,89,0.2)] max-w-sm w-full overflow-hidden relative"
            >
              <button onClick={() => setShowBizCard(false)} className="absolute top-4 right-4 text-white hover:text-red-400 z-10"><XCircle size={28} /></button>
              <div className="bg-gradient-to-b from-oxford to-slate-900 p-8 text-center text-white relative">
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-4 border-slate-card bg-gray-200 overflow-hidden shadow-xl">
                   <img src="/profile.png" className="w-full h-full object-cover"/>
                </div>
                <h2 className="text-2xl font-bold mt-2 font-mono">Kamar Jahan</h2>
                <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mt-1">Finance & Tech</p>
              </div>
              <div className="pt-14 pb-8 px-8 text-center space-y-6">
                <div className="flex justify-center p-2 bg-white rounded-lg w-fit mx-auto">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://kamarjahan.in`} alt="Scan Me" className="w-32 h-32"/>
                </div>
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                    <Mail size={18} className="text-gold"/> <span className="text-sm font-medium font-mono text-slate-300">contact@kamarjahan.in</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- REQUEST MODAL --- */}
      <AnimatePresence>
      {requestModal && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="bg-slate-card border border-slate-700 rounded-2xl shadow-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold text-white mb-2 font-mono">Request Credential</h3>
            <p className="text-slate-400 mb-6 text-sm">Target: <span className="font-bold text-gold">{requestModal}</span></p>
            {reqStatus === 'success' ? (
              <div className="text-center py-8"><CheckCircle size={48} className="text-green-500 mx-auto mb-4"/><p className="font-bold text-gold">Request Transmitted!</p></div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <input autoFocus className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg outline-none focus:border-gold text-white font-mono" placeholder="Enter Contact Info" value={contactInfo} onChange={(e) => setContactInfo(e.target.value)} required />
                <div className="flex gap-3">
                  <button type="button" onClick={() => setRequestModal(null)} className="flex-1 py-3 text-slate-400 font-bold hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                  <button disabled={reqStatus === 'loading'} className="flex-1 py-3 bg-gold text-oxford font-bold rounded-lg hover:bg-gold-glow transition-colors flex justify-center">{reqStatus === 'loading' ? <Loader2 className="animate-spin"/> : "Transmit"}</button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-slate-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tighter text-white font-mono">
            Kamar<span className="text-gold">Jahan</span><span className="animate-pulse text-gold">_</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-300">
            {['Home', 'Achievements', 'Projects', 'Insights'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gold hover:scale-105 transition-all uppercase tracking-widest text-xs relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
              </a>
            ))}
            <ThreeDButton variant="outline" className="!py-2 !px-4 !text-xs" onClick={() => window.location.href='/admin'}>
               Admin Portal
            </ThreeDButton>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white hover:text-gold transition-colors">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-slate-900 border-b border-gold/20 overflow-hidden"
            >
              <div className="flex flex-col gap-4 p-6 font-bold font-mono">
                {['Home', 'Achievements', 'Projects', 'Insights'].map((item) => (
                   <a key={item} href={`#${item.toLowerCase()}`} onClick={()=>setMobileMenuOpen(false)} className="text-slate-300 hover:text-gold">{item}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-24 pb-32 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[80px] -z-10 mt-20 ml-20"></div>

        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="flex-1 text-center md:text-left space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-sm text-gold text-xs font-bold uppercase tracking-widest mb-4">
             <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span> Available for Hire
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 leading-[0.9]">
            FUTURE <br /> <span className="text-stroke-gold">BUILDER</span>
          </h1>
          
          <div className="h-8 font-mono text-xl text-gold/80">
             &gt; {text}<span className="animate-pulse">_</span>
          </div>
          
          <p className="text-slate-400 text-lg max-w-lg mx-auto md:mx-0 leading-relaxed">
            Merging <strong className="text-white">Financial Discipline</strong> with <strong className="text-white">Full-Stack Engineering</strong>. 
            I construct scalable digital ecosystems.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start pt-4">
            <a href="/resume.pdf" download>
                <ThreeDButton icon={<Download size={18}/>}>Download CV</ThreeDButton>
            </a>
            <a href="#contact">
                <ThreeDButton variant="outline">Contact Me</ThreeDButton>
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 100 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1, type: "spring" }}
          className="flex-1 flex justify-center relative perspective-1000"
        >
          <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] preserve-3d animate-float">
             <div className="absolute inset-0 border-2 border-gold/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
             <div className="absolute inset-4 border border-dashed border-slate-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
             
             <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-slate-700/50 shadow-[0_0_50px_rgba(197,160,89,0.2)] bg-slate-900/50 backdrop-blur-sm">
                <img src="/profile.png" alt="Profile" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" />
             </div>

             {/* Floating Icons */}
             <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -top-4 -right-4 p-4 bg-slate-800 border border-slate-600 rounded-xl shadow-xl">
                <BrainCircuit className="text-gold" size={32} />
             </motion.div>
             <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute -bottom-4 -left-4 p-4 bg-slate-800 border border-slate-600 rounded-xl shadow-xl">
                <Wallet className="text-blue-400" size={32} />
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SCROLL INDICATOR */}
      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50 cursor-pointer"
        onClick={() => document.getElementById('achievements')?.scrollIntoView()}
      >
        <ChevronDown size={32} />
      </motion.div>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="Credentials" subtitle="Verified Achievements" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="h-[300px]"
              >
                <ThreeDCard>
                  <div className="flex-1 flex flex-col items-center text-center p-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-gold to-orange-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-gold/20 text-white">
                        <Award size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm mb-6">{item.issuer} • <span className="text-gold font-mono">{item.year}</span></p>
                    <div className="mt-auto w-full">
                       <ThreeDButton variant="ghost" className="w-full text-xs border border-white/10" onClick={() => setRequestModal(item.title)}>
                          <FileText size={14} /> Request Proof
                       </ThreeDButton>
                    </div>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="py-32 bg-slate-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <SectionHeader title="Trajectory" subtitle="My Strategic Roadmap" />
          
          <div className="relative border-l-2 border-slate-700 ml-6 md:ml-1/2 space-y-16">
            {roadmap.map((item, index) => (
               <motion.div 
                 key={item.id} 
                 initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5 }}
                 className={`relative pl-8 md:pl-0 md:flex ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center justify-between w-full group`}
               >
                 <div className={`absolute -left-[9px] md:left-1/2 md:-translate-x-[9px] w-5 h-5 rounded-full border-4 border-slate-900 shadow-[0_0_15px_currentColor] z-10 
                   ${item.status === 'completed' ? 'bg-blue-500 text-blue-500' : item.status === 'current' ? 'bg-gold text-gold animate-pulse' : 'bg-slate-600 text-slate-600'}`}>
                 </div>
                 
                 <div className={`md:w-[45%] glass-card p-6 rounded-xl border border-white/5 transition-all hover:-translate-y-1 hover:border-gold/30 group-hover:shadow-[0_0_30px_-10px_rgba(197,160,89,0.3)]`}>
                    <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${item.status === 'current' ? 'border-gold text-gold bg-gold/10' : 'border-slate-600 text-slate-500'}`}>
                        {item.status}
                        </span>
                        <span className="font-mono text-slate-500 text-xs">{item.year}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400 flex items-center gap-2"><Terminal size={12}/> {item.org}</p>
                 </div>
               </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="Deployments" subtitle="Featured Works" />
          
          <div className="grid md:grid-cols-2 gap-12">
            {projects.slice(0, 4).map((proj, idx) => (
              <motion.div 
                key={proj.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gold blur-[40px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-3xl"></div>
                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-gold/50 transition-colors h-full flex flex-col">
                    <div className="h-64 overflow-hidden relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
                         <img src={proj.imageUrl || "https://picsum.photos/800/600"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter grayscale group-hover:grayscale-0" />
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gold transition-colors">{proj.title}</h3>
                        <p className="text-slate-400 mb-6 line-clamp-3 text-sm leading-relaxed">{proj.desc}</p>
                        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
                             <span className="text-xs font-mono text-gold bg-gold/10 px-3 py-1 rounded">{proj.tech}</span>
                             {proj.link && <a href={proj.link} target="_blank" className="flex items-center gap-2 text-sm font-bold text-white hover:text-gold"><ExternalLink size={16}/> View Live</a>}
                        </div>
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
          
           <div className="text-center mt-16">
            <a href="/projects">
              <ThreeDButton variant="outline">View Complete Archive</ThreeDButton>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 relative bg-slate-900 overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16">
           <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                 <h2 className="text-4xl font-bold text-white mb-6">Let's Build The <span className="text-gold">Future</span></h2>
                 <div className="flex items-center gap-4 text-xl hover:text-gold transition-colors cursor-pointer mb-8 font-mono">
                    <Mail /> contact@kamarjahan.in
                 </div>
                 
                 <div className="flex gap-4 mb-12">
                    {[
                        { icon: <Facebook size={20} />, href: "https://facebook.com/kamarjahan", color: "hover:text-blue-500" },
                        { icon: <Twitter size={20} />, href: "https://x.com/kamarjahan21", color: "hover:text-sky-400" },
                        { icon: <Instagram size={20} />, href: "https://instagram.com/kammu.in", color: "hover:text-pink-500" },
                        { icon: <Music size={20} />, href: "https://music.jachu.xyz", color: "hover:text-green-400" },
                        { icon: <Github size={20} />, href: "https://github.com", color: "hover:text-white" }
                    ].map((s, i) => (
                        <a key={i} href={s.href} target="_blank" className={`bg-slate-800 p-4 rounded-xl border border-slate-700 text-slate-400 transition-all hover:-translate-y-2 hover:shadow-lg ${s.color}`}>
                            {s.icon}
                        </a>
                    ))}
                 </div>

                 <div className="glass-panel p-6 rounded-xl border border-gold/10">
                    <p className="text-xl font-serif italic text-slate-300 leading-relaxed">
                       "Technology is the pen, and Finance is the story. I write both."
                    </p>
                    <p className="text-sm font-bold text-gold mt-4 font-mono">— Kamar Jahan</p>
                 </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
               <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 shadow-2xl space-y-6">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Identity</label>
                    <input name="name" value={formData.name} onChange={handleChange} required type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Coordinates</label>
                    <input name="email" value={formData.email} onChange={handleChange} required type="email" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Transmission</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={4} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white focus:border-gold outline-none transition-colors"></textarea>
                  </div>
                  <ThreeDButton className="w-full" disabled={status === 'loading'}>
                      {status === 'loading' ? <Loader2 className="animate-spin" /> : "Initiate Transmission"}
                  </ThreeDButton>
               </form>
           </motion.div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-500 text-xs font-mono bg-slate-950 border-t border-slate-900">
        <p>© 2025 Muhammad Kamar Jahan. System Online.</p>
      </footer>
    </main>
  );
}

function SectionHeader({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className="text-center mb-16">
            <span className="text-gold font-mono text-xs font-bold uppercase tracking-[0.3em]">{subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-4 relative inline-block">
                {title}
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"></span>
            </h2>
        </div>
    )
}
