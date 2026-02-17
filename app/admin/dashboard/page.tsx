"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/firebase'; 
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { 
  collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy 
} from 'firebase/firestore';
import { 
  LogOut, MessageSquare, Layout, Plus, Trash2, Pencil, 
  Award, Map, FileQuestion, PenTool, Loader2, Save, UploadCloud, Link as LinkIcon, Box 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeDButton } from '@/components/ui/ThreeDButton';

const CLOUDINARY_PRESET = "Portfolio_me"; 
const CLOUDINARY_CLOUD_NAME = "dboikgfsn"; 

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('projects'); 
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // Data States
  const [data, setData] = useState<any>({
      messages: [],
      projects: [],
      achievements: [],
      roadmap: [],
      requests: [],
      blogs: []
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) router.push('/admin');
      else {
        setUser(currentUser);
        fetchData();
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [msg, proj, ach, road, req, blog] = await Promise.all([
          getDocs(query(collection(db, "messages"), orderBy("timestamp", "desc"))),
          getDocs(collection(db, "projects")),
          getDocs(collection(db, "achievements")),
          getDocs(collection(db, "roadmap")),
          getDocs(query(collection(db, "cert_requests"), orderBy("timestamp", "desc"))),
          getDocs(query(collection(db, "blogs"), orderBy("date", "desc")))
      ]);

      setData({
          messages: msg.docs.map(d => ({ id: d.id, ...d.data() })),
          projects: proj.docs.map(d => ({ id: d.id, ...d.data() })),
          achievements: ach.docs.map(d => ({ id: d.id, ...d.data() })),
          roadmap: road.docs.map(d => ({ id: d.id, ...d.data() })),
          requests: req.docs.map(d => ({ id: d.id, ...d.data() })),
          blogs: blog.docs.map(d => ({ id: d.id, ...d.data() }))
      });

    } catch (error) { console.error("Error:", error); } 
    finally { setLoading(false); }
  };

  const handleLogout = async () => { await signOut(auth); router.push('/admin'); };

  if (loading) return <div className="h-screen bg-slate-950 flex items-center justify-center text-gold"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row font-mono overflow-hidden">
      
      {/* HUD Sidebar */}
      <aside className="w-full md:w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col relative z-20">
        <div className="mb-10 flex items-center gap-2">
            <Box className="text-gold" />
            <h1 className="text-xl font-bold tracking-widest text-white">CMD<span className="text-gold">CENTER</span></h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          <MenuBtn icon={<Layout size={18}/>} label="Projects" active={activeTab==='projects'} onClick={()=>setActiveTab('projects')} />
          <MenuBtn icon={<PenTool size={18}/>} label="Insights" active={activeTab==='blogs'} onClick={()=>setActiveTab('blogs')} />
          <MenuBtn icon={<MessageSquare size={18}/>} label="Inbox" count={data.messages.length} active={activeTab==='messages'} onClick={()=>setActiveTab('messages')} />
          <MenuBtn icon={<Award size={18}/>} label="Credentials" active={activeTab==='achievements'} onClick={()=>setActiveTab('achievements')} />
          <MenuBtn icon={<Map size={18}/>} label="Trajectory" active={activeTab==='roadmap'} onClick={()=>setActiveTab('roadmap')} />
          <MenuBtn icon={<FileQuestion size={18}/>} label="Requests" count={data.requests.length} active={activeTab==='requests'} onClick={()=>setActiveTab('requests')} />
        </nav>

        <div className="pt-6 border-t border-slate-800">
            <button onClick={handleLogout} className="flex items-center gap-3 text-red-400 hover:text-red-300 w-full p-3 rounded hover:bg-red-500/10 transition-colors">
                <LogOut size={18} /> Disconnect
            </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="p-8 h-screen overflow-y-auto relative z-10">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'projects' && <GenericList title="Projects" items={data.projects} subtitleKey="tech" />}
                    {activeTab === 'messages' && <MessageList messages={data.messages} />}
                    {activeTab === 'achievements' && <GenericList title="Achievements" items={data.achievements} subtitleKey="issuer" />}
                    {activeTab === 'roadmap' && <GenericList title="Roadmap" items={data.roadmap} subtitleKey="status" />}
                    {activeTab === 'requests' && <RequestList requests={data.requests} />}
                    {activeTab === 'blogs' && <GenericList title="Blogs" items={data.blogs} subtitleKey="category" />}
                </motion.div>
            </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// Sub-components for cleaner code
function MenuBtn({icon, label, active, onClick, count}: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all ${active ? 'bg-gold/10 border-gold text-gold shadow-[0_0_15px_rgba(197,160,89,0.2)]' : 'border-transparent text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
        <div className="flex items-center gap-3">{icon} <span className="text-sm font-bold uppercase tracking-wider">{label}</span></div>
        {count > 0 && <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{count}</span>}
    </button>
  )
}

function GenericList({ title, items, subtitleKey }: any) {
    return (
        <div>
            <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                <h2 className="text-3xl font-bold text-white uppercase tracking-widest">{title} <span className="text-gold">DATABASE</span></h2>
                <ThreeDButton className="!py-2 !text-xs" icon={<Plus size={16}/>}>Add Entry</ThreeDButton>
            </div>
            <div className="grid gap-4">
                {items.map((item: any) => (
                    <div key={item.id} className="bg-slate-900/50 border border-slate-700 p-6 rounded-xl hover:border-gold/50 transition-colors flex justify-between items-center group">
                        <div>
                            <h3 className="font-bold text-lg text-white group-hover:text-gold transition-colors">{item.title}</h3>
                            <p className="text-xs text-slate-500 font-mono mt-1">{item[subtitleKey]}</p>
                        </div>
                        <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 hover:text-blue-400"><Pencil size={18}/></button>
                            <button className="p-2 hover:text-red-400"><Trash2 size={18}/></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function MessageList({ messages }: any) {
    return (
        <div>
             <h2 className="text-3xl font-bold text-white uppercase tracking-widest mb-8">Secure <span className="text-gold">INBOX</span></h2>
             <div className="space-y-4">
                {messages.map((msg: any) => (
                    <div key={msg.id} className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
                        <div className="flex justify-between mb-2">
                            <span className="text-gold font-bold">{msg.name}</span>
                            <span className="text-xs text-slate-500">{msg.timestamp?.seconds ? new Date(msg.timestamp.seconds * 1000).toLocaleDateString() : 'Now'}</span>
                        </div>
                        <p className="text-slate-300 text-sm mb-2">{msg.message}</p>
                        <span className="text-xs text-slate-500 font-mono">{msg.email}</span>
                    </div>
                ))}
             </div>
        </div>
    )
}

function RequestList({ requests }: any) {
    return (
        <div>
            <h2 className="text-3xl font-bold text-white uppercase tracking-widest mb-8">Access <span className="text-gold">REQUESTS</span></h2>
            <div className="grid gap-4">
                {requests.map((req: any) => (
                     <div key={req.id} className="bg-slate-900 border-l-4 border-gold p-4 rounded-r-xl flex justify-between items-center">
                        <div>
                            <p className="text-white font-bold">{req.achievement}</p>
                            <p className="text-sm text-slate-400 font-mono mt-1">CONTACT: {req.contact}</p>
                        </div>
                        <button className="text-red-500 hover:bg-red-500/10 p-2 rounded"><Trash2 size={18}/></button>
                     </div>
                ))}
            </div>
        </div>
    )
}