import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  FileText, 
  CreditCard, 
  Image as ImageIcon, 
  LogOut, 
  Menu, 
  X,
  Home,
  BookOpen,
  Camera,
  Settings,
  Plus,
  Search,
  ChevronRight,
  School,
  Printer,
  Trash2,
  Edit,
  Phone,
  MapPin,
  User as UserIcon,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Student, Post, Result, Fee } from './types';
import { cn } from './lib/utils';

// --- Components ---

const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel }: { isOpen: boolean, title: string, message: string, onConfirm: () => void, onCancel: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100] no-print">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-slate-500 mb-6">{message}</p>
        <div className="flex gap-4">
          <button onClick={onCancel} className="flex-1 py-3 border rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors">Delete</button>
        </div>
      </motion.div>
    </div>
  );
};

const MediaRenderer = ({ url, alt, className }: { url: string | null | undefined, alt: string, className?: string }) => {
  const getYoutubeId = (url: string | null | undefined) => {
    if (!url || typeof url !== 'string') return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youtubeId = getYoutubeId(url);

  if (youtubeId) {
    return (
      <iframe
        className={cn("w-full h-full border-none", className)}
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={alt}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    );
  }

  return (
    <img 
      src={url || 'https://picsum.photos/seed/school/800/600'} 
      alt={alt} 
      className={cn("w-full h-full object-cover", className)} 
      referrerPolicy="no-referrer" 
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/20 group-hover:scale-110 transition-transform">
              <School className="w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-tight leading-none text-slate-900">St. Xavier's</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">International School</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-10">
            <Link to="/" className={cn("text-sm font-bold uppercase tracking-widest transition-all", location.pathname === '/' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}>Home</Link>
            <Link to="/blogs" className={cn("text-sm font-bold uppercase tracking-widest transition-all", location.pathname === '/blogs' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}>Blogs</Link>
            <Link to="/gallery" className={cn("text-sm font-bold uppercase tracking-widest transition-all", location.pathname === '/gallery' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}>Gallery</Link>
            <Link to="/admin/login" className="px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all">Admin Panel</Link>
          </div>

          <button className="md:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-slate-200 p-6 space-y-6"
          >
            <Link to="/" className="block text-slate-900 font-bold uppercase tracking-widest text-sm" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/blogs" className="block text-slate-900 font-bold uppercase tracking-widest text-sm" onClick={() => setIsOpen(false)}>Blogs</Link>
            <Link to="/gallery" className="block text-slate-900 font-bold uppercase tracking-widest text-sm" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/admin/login" className="block text-indigo-600 font-bold uppercase tracking-widest text-sm" onClick={() => setIsOpen(false)}>Admin Login</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <footer className="py-20 bg-white border-t border-slate-100 no-print">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12">
          <div className="flex items-center gap-3">
            <School className="w-10 h-10 text-indigo-600" />
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-2xl tracking-tight leading-none">St. Xavier's</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">International School</span>
            </div>
          </div>
          <div className="flex gap-10">
            <Link to="/" className="text-slate-500 hover:text-indigo-600 font-bold transition-colors">Home</Link>
            <Link to="/blogs" className="text-slate-500 hover:text-indigo-600 font-bold transition-colors">Blogs</Link>
            <Link to="/gallery" className="text-slate-500 hover:text-indigo-600 font-bold transition-colors">Gallery</Link>
          </div>
        </div>
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm">© 2026 St. Xavier's International School, India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin/login" className="text-slate-300 hover:text-slate-500 text-xs transition-colors">Admin Login</Link>
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
              <Phone className="w-3 h-3" /> +91 98765 43210
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(setPosts);
  }, []);

  return (
    <div className="pt-16 pb-12">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=2071" 
            alt="School Campus" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 bg-indigo-600/30 backdrop-blur-md border border-indigo-500/30 rounded-full text-indigo-300 font-bold text-xs uppercase tracking-[0.2em] mb-6">
              Welcome to St. Xavier's International
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 tracking-tight leading-[0.9]">
              Shaping <span className="text-indigo-400">Brilliant</span> <br />
              Minds in India.
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
              A premier institution dedicated to academic excellence, cultural richness, 
              and the holistic development of every child.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/blogs" className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/20 flex items-center gap-2 group">
                Explore Campus Life <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all">
                Admission 2026-27
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Stats Card */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-12 right-12 hidden lg:block glass p-8 rounded-[2.5rem] border-white/10 max-w-xs"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-2xl">🏆</div>
            <div>
              <p className="text-white font-bold">Top Rated School</p>
              <p className="text-slate-400 text-xs">Education World 2025</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Students</span>
              <span className="text-white font-bold">2500+</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1.5 }} className="h-full bg-indigo-500"></motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef14697593?auto=format&fit=crop&q=80&w=1864" 
                alt="Indian Students" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-indigo-600/10 rounded-full blur-3xl"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-xs mb-6 block">Our Legacy</span>
            <h2 className="text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">Leading Education <br />in the Heart of India</h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light">
              St. Xavier's International School has been a beacon of knowledge since 1995. 
              We blend traditional Indian values with a global curriculum to create 
              well-rounded citizens of the world.
            </p>
            <div className="grid grid-cols-2 gap-10">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <h4 className="text-4xl font-bold text-indigo-600 mb-2">25+</h4>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Years of Excellence</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <h4 className="text-4xl font-bold text-indigo-600 mb-2">50+</h4>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Expert Faculty</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-display font-bold text-slate-900 mb-6"
          >
            The St. Xavier's Way
          </motion.h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Our core principles that guide every student towards a successful future.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          {[
            { title: 'Academic Rigor', desc: 'A curriculum designed to challenge and inspire intellectual growth.', icon: '📚', color: 'bg-blue-50' },
            { title: 'Cultural Pride', desc: 'Celebrating the rich heritage of India through arts and festivals.', icon: '🇮🇳', color: 'bg-orange-50' },
            { title: 'Global Outlook', desc: 'Preparing students for success on the international stage.', icon: '🌍', color: 'bg-green-50' },
          ].map((value, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.2,
                ease: [0.21, 0.47, 0.32, 0.98]
              }}
              whileHover={{ 
                y: -15,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group transition-all cursor-default"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i * 0.2) + 0.3, type: "spring", stiffness: 200 }}
                className={cn("w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-8 transition-transform group-hover:scale-110 group-hover:rotate-6", value.color)}
              >
                {value.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">{value.title}</h3>
              <p className="text-slate-600 leading-relaxed font-light">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Blogs */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-display font-bold text-slate-900 mb-4">Campus Buzz</h2>
              <p className="text-slate-500 text-lg">Latest updates and stories from our vibrant community</p>
            </div>
            <Link to="/blogs" className="px-8 py-4 bg-slate-50 text-indigo-600 font-bold rounded-2xl flex items-center gap-2 hover:bg-indigo-50 transition-all">
              View All Stories <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {posts.filter(p => p.type === 'blog').length > 0 ? (
              posts.filter(p => p.type === 'blog').slice(0, 3).map((post, i) => (
                <motion.div 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="relative h-72 rounded-[2.5rem] overflow-hidden mb-8">
                    <MediaRenderer 
                      url={post.media_url} 
                      alt={post.title} 
                      className="group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute top-6 left-6 px-4 py-2 glass rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                      {new Date(post.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-slate-500 line-clamp-3 mb-6 font-light leading-relaxed">{post.content}</p>
                  <Link to="/blogs" className="inline-flex items-center gap-2 text-indigo-600 font-bold group/link">
                    Read Story <div className="w-8 h-[2px] bg-indigo-600 group-hover/link:w-12 transition-all"></div>
                  </Link>
                </motion.div>
              ))
            ) : (
              [1, 2, 3].map(i => (
                <div key={i} className="bg-slate-50 rounded-[2.5rem] h-[28rem] animate-pulse"></div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="text-5xl font-display font-bold text-white mb-8 leading-tight">Begin Your Journey <br />With Us Today</h2>
            <p className="text-slate-400 text-xl mb-12 font-light leading-relaxed">
              We invite you to visit our campus and experience the St. Xavier's difference. 
              Our admissions team is here to guide you through every step.
            </p>
            <div className="space-y-8">
              {[
                { icon: <MapPin />, label: 'Location', val: 'Knowledge Park, Sector 12, New Delhi, India' },
                { icon: <Phone />, label: 'Contact', val: '+91 98765 43210 / +91 11 2345 6789' },
                { icon: <BookOpen />, label: 'Email', val: 'admissions@stxaviers.edu.in' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-indigo-400">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-white text-lg font-medium">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[3.5rem] shadow-2xl"
          >
            <h3 className="text-3xl font-bold mb-8 text-slate-900">Admission Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="Parent Name" className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                <input placeholder="Student Name" className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
              <input placeholder="Mobile Number (+91)" className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              <select className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                <option>Select Class for Admission</option>
                <option>Nursery - KG</option>
                <option>Class 1 - 5</option>
                <option>Class 6 - 10</option>
                <option>Class 11 - 12</option>
              </select>
              <textarea placeholder="Your Message" rows={4} className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"></textarea>
              <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">Submit Inquiry</button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const BlogsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(data => setPosts(data.filter((p: Post) => p.type === 'blog')));
  }, []);

  return (
    <div className="pt-24 pb-12 max-w-5xl mx-auto px-4">
      <h1 className="text-4xl font-display font-bold mb-12">School Blog & Stories</h1>
      <div className="space-y-12">
        {posts.map(post => (
          <article key={post.id} className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-3xl overflow-hidden aspect-video bg-slate-100">
              <MediaRenderer url={post.media_url} alt={post.title} />
            </div>
            <div>
              <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-2 block">Story</span>
              <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">{post.content}</p>
              <div className="text-slate-400 text-sm">{new Date(post.created_at).toLocaleDateString()}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const [media, setMedia] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(data => setMedia(data.filter((p: Post) => p.type !== 'blog')));
  }, []);

  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-display font-bold mb-4">Gallery</h1>
      <p className="text-slate-500 mb-12">Moments captured in our cultural events and daily life</p>
      
      <div className="columns-1 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {media.map(item => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative group rounded-2xl overflow-hidden break-inside-avoid"
          >
            <div className="aspect-video bg-slate-900">
              <MediaRenderer url={item.media_url} alt={item.title} />
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white pointer-events-none">
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-xs opacity-80">{item.type.toUpperCase()}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/admin/dashboard');
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-200"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <School className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-display font-bold">Admin Login</h1>
          <p className="text-slate-500">Manage your school efficiently</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input 
              type="email" 
              required 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@school.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              required 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            Sign In
          </button>
          <Link to="/" className="block text-center text-sm text-slate-500 hover:text-indigo-600 font-medium pt-2">
            ← Back to Website
          </Link>
        </form>
      </motion.div>
    </div>
  );
};

// --- Admin Dashboard ---

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) navigate('/admin/login');
  }, [user, navigate]);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const menuItems = [
    { to: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/students", icon: Users, label: "Students" },
    { to: "/admin/results", icon: FileText, label: "Results" },
    { to: "/admin/fees", icon: CreditCard, label: "Fees" },
    { to: "/admin/posts", icon: BookOpen, label: "CMS (Blogs/Media)" },
    { to: "/admin/users", icon: Settings, label: "User Management" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-50 no-print">
        <div className="flex items-center gap-2">
          <School className="w-6 h-6 text-indigo-600" />
          <span className="font-display font-bold text-lg">Admin Panel</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden no-print"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 transform md:relative md:translate-x-0 no-print",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-100 hidden md:flex items-center gap-2">
          <School className="w-6 h-6 text-indigo-600" />
          <span className="font-display font-bold text-lg">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link 
              key={item.to}
              to={item.to} 
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                location.pathname === item.to 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
              )}
            >
              <item.icon className="w-5 h-5" /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 w-full rounded-xl transition-all">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState({ students: 0, pendingFees: 0, results: 0, posts: 0 });
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch stats:", err);
        setLoading(false);
      });
  }, []);

  const statCards = [
    { label: 'Total Students', value: stats.students.toLocaleString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Pending Fees', value: `₹${stats.pendingFees.toLocaleString()}`, icon: CreditCard, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Recent Results', value: stats.results.toLocaleString(), icon: FileText, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Active Blogs', value: stats.posts.toLocaleString(), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Welcome Back, {user?.email?.split('@')[0] || 'Admin'}</h1>
        <p className="text-slate-500">Here's what's happening in your school today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} className="admin-card animate-pulse flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-200 rounded-2xl"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                <div className="h-5 bg-slate-200 rounded w-3/4"></div>
              </div>
            </div>
          ))
        ) : (
          statCards.map((stat, i) => (
            <div key={i} className="admin-card flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
};

const AdminStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [newStudent, setNewStudent] = useState({ 
    name: '', roll_no: '', class: '', section: '', age: '', 
    father_name: '', mother_name: '', guardian_name: '', address: '', contact: '' 
  });
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = () => fetch('/api/students').then(res => res.json()).then(setStudents);
  useEffect(() => { fetchStudents(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingStudent ? 'PUT' : 'POST';
    const url = editingStudent ? `/api/students/${editingStudent.id}` : '/api/students';
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStudent)
    });
    setShowAdd(false);
    setEditingStudent(null);
    setNewStudent({ 
      name: '', roll_no: '', class: '', section: '', age: '', 
      father_name: '', mother_name: '', guardian_name: '', address: '', contact: '' 
    });
    fetchStudents();
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setNewStudent({
      name: student.name,
      roll_no: student.roll_no,
      class: student.class,
      section: student.section,
      age: student.age.toString(),
      father_name: student.father_name,
      mother_name: student.mother_name,
      guardian_name: student.guardian_name,
      address: student.address,
      contact: student.contact
    });
    setShowAdd(true);
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchStudents();
      } else {
        setError('Failed to delete: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      setError('Error deleting: ' + error.message);
    }
    setConfirmDelete(null);
  };

  const handlePrint = () => {
    // Note: window.print() is often blocked in sandboxed iframes.
    // We can try it, but it might not work.
    try {
      window.print();
    } catch (e) {
      console.error("Print failed:", e);
    }
  };

  return (
    <AdminLayout>
      <ConfirmDialog 
        isOpen={confirmDelete !== null}
        title="Delete Student?"
        message="Are you sure you want to delete this student? All related records will be removed."
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="flex justify-between items-center mb-8 no-print">
        <h1 className="text-3xl font-display font-bold">Student Management</h1>
        <div className="flex gap-3">
          <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all">
            <Printer className="w-5 h-5" /> Print List
          </button>
          <button onClick={() => { setShowAdd(true); setEditingStudent(null); }} className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
            <Plus className="w-5 h-5" /> Add Student
          </button>
        </div>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px] md:min-w-0">
            <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-bold text-slate-600">Roll No</th>
              <th className="px-6 py-4 font-bold text-slate-600">Name</th>
              <th className="px-6 py-4 font-bold text-slate-600">Class & Sec</th>
              <th className="px-6 py-4 font-bold text-slate-600">Parents</th>
              <th className="px-6 py-4 font-bold text-slate-600">Contact</th>
              <th className="px-6 py-4 font-bold text-slate-600 no-print">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map(s => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-sm">{s.roll_no}</td>
                <td className="px-6 py-4">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-slate-400">Age: {s.age}</div>
                </td>
                <td className="px-6 py-4">{s.class} - {s.section}</td>
                <td className="px-6 py-4">
                  <div className="text-sm">F: {s.father_name}</div>
                  <div className="text-sm">M: {s.mother_name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm"><Phone className="w-3 h-3" /> {s.contact}</div>
                  <div className="flex items-center gap-1 text-xs text-slate-400"><MapPin className="w-3 h-3" /> {s.address}</div>
                </td>
                <td className="px-6 py-4 no-print">
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(s)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => setConfirmDelete(s.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60] no-print">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-auto">
              <h2 className="text-2xl font-bold mb-6">{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
              <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest">Basic Information</h3>
                  <input placeholder="Full Name" required className="w-full p-3 border rounded-xl" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} />
                  <input placeholder="Roll Number" required className="w-full p-3 border rounded-xl" value={newStudent.roll_no} onChange={e => setNewStudent({...newStudent, roll_no: e.target.value})} />
                  <div className="grid grid-cols-2 gap-2">
                    <input placeholder="Class" required className="w-full p-3 border rounded-xl" value={newStudent.class} onChange={e => setNewStudent({...newStudent, class: e.target.value})} />
                    <input placeholder="Section" required className="w-full p-3 border rounded-xl" value={newStudent.section} onChange={e => setNewStudent({...newStudent, section: e.target.value})} />
                  </div>
                  <input type="number" placeholder="Age" required className="w-full p-3 border rounded-xl" value={newStudent.age} onChange={e => setNewStudent({...newStudent, age: e.target.value})} />
                  <input placeholder="Indian Mobile (+91)" required className="w-full p-3 border rounded-xl" value={newStudent.contact} onChange={e => setNewStudent({...newStudent, contact: e.target.value})} />
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest">Family & Address</h3>
                  <input placeholder="Father's Name" required className="w-full p-3 border rounded-xl" value={newStudent.father_name} onChange={e => setNewStudent({...newStudent, father_name: e.target.value})} />
                  <input placeholder="Mother's Name" required className="w-full p-3 border rounded-xl" value={newStudent.mother_name} onChange={e => setNewStudent({...newStudent, mother_name: e.target.value})} />
                  <input placeholder="Guardian's Name" className="w-full p-3 border rounded-xl" value={newStudent.guardian_name} onChange={e => setNewStudent({...newStudent, guardian_name: e.target.value})} />
                  <textarea placeholder="Full Address" required rows={3} className="w-full p-3 border rounded-xl" value={newStudent.address} onChange={e => setNewStudent({...newStudent, address: e.target.value})} />
                </div>
                <div className="col-span-full flex gap-4 pt-4">
                  <button type="button" onClick={() => { setShowAdd(false); setEditingStudent(null); }} className="flex-1 py-3 border rounded-xl font-bold">Cancel</button>
                  <button className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">Save Student</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

const AdminCMS = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', type: 'blog', media_url: '' });
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const fetchPosts = () => fetch('/api/posts').then(res => res.json()).then(setPosts);
  useEffect(() => { fetchPosts(); }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewPost({ ...newPost, media_url: reader.result as string });
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPost)
    });
    setNewPost({ title: '', content: '', type: 'blog', media_url: '' });
    setShowAdd(false);
    fetchPosts();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    fetchPosts();
    setConfirmDelete(null);
  };

  return (
    <AdminLayout>
      <ConfirmDialog 
        isOpen={confirmDelete !== null}
        title="Delete Content?"
        message="Are you sure you want to delete this content?"
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold">Content Management</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
          <Plus className="w-5 h-5" /> Add Content
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map(post => (
          <div key={post.id} className="admin-card flex gap-4">
            <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
              <MediaRenderer url={post.media_url} alt={post.title} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg">{post.title}</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">{post.type}</span>
              </div>
              <p className="text-slate-500 text-sm line-clamp-2 mb-2">{post.content}</p>
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-400">{new Date(post.created_at).toLocaleDateString()}</p>
                <button 
                  onClick={() => setConfirmDelete(post.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-lg">
              <h2 className="text-2xl font-bold mb-6">Create New Content</h2>
              <form onSubmit={handleAdd} className="space-y-4">
                <input 
                  placeholder="Title" 
                  required 
                  className="w-full p-3 border rounded-xl" 
                  value={newPost.title}
                  onChange={e => setNewPost({...newPost, title: e.target.value})} 
                />
                <select 
                  className="w-full p-3 border rounded-xl" 
                  value={newPost.type}
                  onChange={e => setNewPost({...newPost, type: e.target.value as any})}
                >
                  <option value="blog">Blog Post</option>
                  <option value="photo">Gallery Photo</option>
                  <option value="video">Cultural Video</option>
                </select>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Media Option 1: Paste URL</label>
                  <input 
                    placeholder="Media URL (Image/Video Link)" 
                    className="w-full p-3 border rounded-xl" 
                    value={newPost.media_url.startsWith('data:') ? '' : newPost.media_url}
                    onChange={e => setNewPost({...newPost, media_url: e.target.value})} 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Media Option 2: Upload Image</label>
                  <div className="relative group">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                      onChange={handleFileUpload}
                    />
                    <div className={cn(
                      "w-full p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 transition-all",
                      newPost.media_url.startsWith('data:') ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
                    )}>
                      {isUploading ? (
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                      ) : newPost.media_url.startsWith('data:') ? (
                        <>
                          <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-white shadow-sm">
                            <img src={newPost.media_url} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-sm font-bold text-indigo-600">Image Selected</span>
                          <button 
                            type="button" 
                            onClick={(e) => { e.stopPropagation(); setNewPost({...newPost, media_url: ''}); }}
                            className="text-xs text-red-500 hover:underline"
                          >
                            Remove
                          </button>
                        </>
                      ) : (
                        <>
                          <Camera className="w-8 h-8 text-slate-400" />
                          <span className="text-sm text-slate-500">Click or drag to upload image</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <textarea 
                  placeholder="Content / Description" 
                  rows={4} 
                  className="w-full p-3 border rounded-xl" 
                  value={newPost.content}
                  onChange={e => setNewPost({...newPost, content: e.target.value})} 
                />
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-3 border rounded-xl font-bold">Cancel</button>
                  <button disabled={isUploading} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold disabled:opacity-50">
                    {isUploading ? 'Processing...' : 'Publish'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

const AdminResults = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [allResults, setAllResults] = useState<Result[]>([]);
  const [newResults, setNewResults] = useState([{ subject: '', marks: 0, grade: '' }]);
  const [editingResult, setEditingResult] = useState<Result | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/students').then(res => res.json()).then(setStudents);
    fetch('/api/results').then(res => res.json()).then(setAllResults);
  }, []);

  useEffect(() => {
    if (selectedStudent) {
      fetch(`/api/results/${selectedStudent}`).then(res => res.json()).then(setResults);
    }
  }, [selectedStudent]);

  const addRow = () => {
    setNewResults([...newResults, { subject: '', marks: 0, grade: '' }]);
  };

  const removeRow = (index: number) => {
    if (newResults.length > 1) {
      setNewResults(newResults.filter((_, i) => i !== index));
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    
    if (editingResult) {
      await fetch(`/api/results/${editingResult.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newResults[0], student_id: selectedStudent })
      });
      setEditingResult(null);
    } else {
      for (const res of newResults) {
        if (!res.subject) continue;
        await fetch('/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...res, student_id: selectedStudent })
        });
      }
    }
    
    fetch(`/api/results/${selectedStudent}`).then(res => res.json()).then(setResults);
    fetch('/api/results').then(res => res.json()).then(setAllResults);
    setNewResults([{ subject: '', marks: 0, grade: '' }]);
  };

  const handleEdit = (result: Result) => {
    setEditingResult(result);
    setNewResults([{ subject: result.subject, marks: result.marks, grade: result.grade }]);
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/results/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        if (selectedStudent) {
          const resultsRes = await fetch(`/api/results/${selectedStudent}`);
          const resultsData = await resultsRes.json();
          setResults(resultsData);
        }
        const allResultsRes = await fetch('/api/results');
        const allResultsData = await allResultsRes.json();
        setAllResults(allResultsData);
      } else {
        setError('Failed to delete: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      setError('Error deleting: ' + error.message);
    }
    setConfirmDelete(null);
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      console.error("Print failed:", e);
    }
  };

  const currentStudent = students.find(s => s.id === selectedStudent);
  const totalMarks = results.reduce((sum, r) => sum + r.marks, 0);
  const percentage = results.length > 0 ? (totalMarks / (results.length * 100)) * 100 : 0;

  // Calculate position
  const getPosition = () => {
    if (!currentStudent) return '-';
    
    const classStudents = students.filter(s => s.class === currentStudent.class && s.section === currentStudent.section);
    const studentTotals = classStudents.map(s => {
      const sResults = allResults.filter(r => r.student_id === s.id);
      return {
        id: s.id,
        total: sResults.reduce((sum, r) => sum + r.marks, 0)
      };
    }).sort((a, b) => b.total - a.total);

    const rank = studentTotals.findIndex(s => s.id === selectedStudent) + 1;
    if (rank === 1) return 'Ist';
    if (rank === 2) return 'Second';
    if (rank === 3) return 'Third';
    if (rank === 4) return 'Fourth';
    return `${rank}th`;
  };

  return (
    <AdminLayout>
      <ConfirmDialog 
        isOpen={confirmDelete !== null}
        title="Delete Result?"
        message="Are you sure you want to delete this result?"
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="flex justify-between items-center mb-8 no-print">
        <h1 className="text-3xl font-display font-bold">Academic Results</h1>
        <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all">
          <Printer className="w-5 h-5" /> Print Report Card
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="admin-card no-print">
          <h2 className="font-bold mb-4">Select Student</h2>
          <div className="space-y-2 max-h-[500px] overflow-auto">
            {students.map(s => (
              <button 
                key={s.id} 
                onClick={() => setSelectedStudent(s.id)}
                className={cn(
                  "w-full text-left p-3 rounded-xl transition-all",
                  selectedStudent === s.id ? "bg-indigo-600 text-white" : "hover:bg-slate-100"
                )}
              >
                <p className="font-bold text-sm">{s.name}</p>
                <p className="text-xs opacity-70">Roll: {s.roll_no} | Sec: {s.section}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {selectedStudent ? (
            <>
              <div className="admin-card no-print">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold">{editingResult ? 'Update Result' : 'Enter Results'}</h2>
                  {!editingResult && (
                    <button onClick={addRow} className="flex items-center gap-1 text-sm text-indigo-600 font-bold hover:text-indigo-700">
                      <Plus className="w-4 h-4" /> Add Subject
                    </button>
                  )}
                </div>
                <form onSubmit={handleAdd} className="space-y-4">
                  {newResults.map((res, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-5">
                        <input 
                          placeholder="Subject" 
                          required 
                          className="w-full p-3 border rounded-xl text-sm" 
                          value={res.subject} 
                          onChange={e => {
                            const updated = [...newResults];
                            updated[idx].subject = e.target.value;
                            setNewResults(updated);
                          }} 
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          type="number" 
                          placeholder="Marks" 
                          required 
                          className="w-full p-3 border rounded-xl text-sm" 
                          value={res.marks || ''} 
                          onChange={e => {
                            const updated = [...newResults];
                            updated[idx].marks = parseInt(e.target.value) || 0;
                            setNewResults(updated);
                          }} 
                        />
                      </div>
                      <div className="col-span-3">
                        <input 
                          placeholder="Grade" 
                          required 
                          className="w-full p-3 border rounded-xl text-sm" 
                          value={res.grade} 
                          onChange={e => {
                            const updated = [...newResults];
                            updated[idx].grade = e.target.value;
                            setNewResults(updated);
                          }} 
                        />
                      </div>
                      <div className="col-span-1">
                        {!editingResult && (
                          <button 
                            type="button" 
                            onClick={() => removeRow(idx)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <button className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">
                      {editingResult ? 'Update Result' : 'Save All Results'}
                    </button>
                    {editingResult && (
                      <button 
                        type="button" 
                        onClick={() => {
                          setEditingResult(null);
                          setNewResults([{ subject: '', marks: 0, grade: '' }]);
                        }}
                        className="px-6 py-3 border rounded-xl font-bold"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="admin-card p-0 overflow-hidden bg-white shadow-2xl border-0">
                <div className="p-4 bg-indigo-50/50 border-b border-indigo-100 no-print flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Report Card For</span>
                    <h3 className="font-bold text-slate-900">{currentStudent?.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-slate-600">Roll No: {currentStudent?.roll_no}</p>
                    <p className="text-xs font-medium text-slate-600">Class: {currentStudent?.class} ({currentStudent?.section})</p>
                  </div>
                </div>
                
                <div className="p-8 print:p-0">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-display font-black text-slate-900 uppercase tracking-tighter">ST. XAVIER'S INTERNATIONAL SCHOOL</h2>
                    <p className="text-xs font-bold text-indigo-600 tracking-[0.3em] uppercase mt-1">Academic Performance Report Card</p>
                    <div className="w-24 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8 text-sm border-y border-slate-100 py-6">
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Student Name</span>
                      <span className="font-bold text-slate-900">{currentStudent?.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Roll Number</span>
                      <span className="font-bold text-slate-900">{currentStudent?.roll_no}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Class & Section</span>
                      <span className="font-bold text-slate-900">{currentStudent?.class} - {currentStudent?.section}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Academic Year</span>
                      <span className="font-bold text-slate-900">2025-2026</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full mb-8 min-w-[600px] md:min-w-0">
                      <thead>
                        <tr className="border-b-2 border-slate-900">
                        <th className="py-4 text-left font-black uppercase text-xs tracking-widest">Subject</th>
                        <th className="py-4 text-center font-black uppercase text-xs tracking-widest">Max Marks</th>
                        <th className="py-4 text-center font-black uppercase text-xs tracking-widest">Obtained</th>
                        <th className="py-4 text-right font-black uppercase text-xs tracking-widest">Grade</th>
                        <th className="py-4 text-right font-black uppercase text-xs tracking-widest no-print">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.map(r => (
                        <tr key={r.id} className="group">
                          <td className="py-4 font-bold text-slate-800">{r.subject}</td>
                          <td className="py-4 text-center text-slate-400">100</td>
                          <td className="py-4 text-center font-black text-indigo-600">{r.marks}</td>
                          <td className="py-4 text-right">
                            <span className="inline-block px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-sm">{r.grade}</span>
                          </td>
                          <td className="py-4 text-right no-print">
                            <button onClick={() => handleEdit(r)} className="p-2 text-indigo-400 hover:text-indigo-600 transition-colors mr-2">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => setConfirmDelete(r.id)} className="p-2 text-red-400 hover:text-red-600 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-slate-900 bg-slate-50">
                        <td className="py-4 font-black uppercase text-xs">Total Aggregate</td>
                        <td className="py-4 text-center text-slate-400">{results.length * 100}</td>
                        <td className="py-4 text-center font-black text-xl text-slate-900">{totalMarks}</td>
                        <td colSpan={2} className="py-4 text-right">
                          <span className="text-xs text-slate-500 mr-2">Percentage:</span>
                          <span className="font-black text-slate-900">{percentage.toFixed(2)}%</span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                  <div className="grid grid-cols-3 gap-8 mt-12">
                    <div className="border-t border-slate-200 pt-4 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Final Position</p>
                      <p className="text-2xl font-black text-indigo-600 uppercase italic">{getPosition()}</p>
                    </div>
                    <div className="border-t border-slate-200 pt-4 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Class Teacher</p>
                      <div className="h-8"></div>
                      <p className="text-[10px] font-bold text-slate-900 uppercase">Signature</p>
                    </div>
                    <div className="border-t border-slate-200 pt-4 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Principal</p>
                      <div className="h-8"></div>
                      <p className="text-[10px] font-bold text-slate-900 uppercase">Seal & Sign</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="admin-card h-full flex items-center justify-center text-slate-400">
              Select a student to manage results
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

const AdminFees = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [fees, setFees] = useState<Fee[]>([]);
  const [editingFee, setEditingFee] = useState<Fee | null>(null);
  const [newFee, setNewFee] = useState({ amount: 0, status: 'Paid', date: new Date().toISOString().split('T')[0] });
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/students').then(res => res.json()).then(setStudents);
  }, []);

  useEffect(() => {
    if (selectedStudent) {
      fetch(`/api/fees/${selectedStudent}`).then(res => res.json()).then(setFees);
    }
  }, [selectedStudent]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    const method = editingFee ? 'PUT' : 'POST';
    const url = editingFee ? `/api/fees/${editingFee.id}` : '/api/fees';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newFee, student_id: selectedStudent })
    });
    fetch(`/api/fees/${selectedStudent}`).then(res => res.json()).then(setFees);
    setEditingFee(null);
    setNewFee({ amount: 0, status: 'Paid', date: new Date().toISOString().split('T')[0] });
  };

  const handleEdit = (fee: Fee) => {
    setEditingFee(fee);
    setNewFee({ amount: fee.amount, status: fee.status, date: fee.date });
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/fees/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        if (selectedStudent) {
          const feesRes = await fetch(`/api/fees/${selectedStudent}`);
          const feesData = await feesRes.json();
          setFees(feesData);
        }
      } else {
        setError('Failed to delete: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      setError('Error deleting: ' + error.message);
    }
    setConfirmDelete(null);
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      console.error("Print failed:", e);
    }
  };

  return (
    <AdminLayout>
      <ConfirmDialog 
        isOpen={confirmDelete !== null}
        title="Delete Fee Record?"
        message="Are you sure you want to delete this fee record?"
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="flex justify-between items-center mb-8 no-print">
        <h1 className="text-3xl font-display font-bold">Fee Management</h1>
        <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all">
          <Printer className="w-5 h-5" /> Print Receipt
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="admin-card no-print">
          <h2 className="font-bold mb-4">Select Student</h2>
          <div className="space-y-2 max-h-[500px] overflow-auto">
            {students.map(s => (
              <button 
                key={s.id} 
                onClick={() => setSelectedStudent(s.id)}
                className={cn(
                  "w-full text-left p-3 rounded-xl transition-all",
                  selectedStudent === s.id ? "bg-indigo-600 text-white" : "hover:bg-slate-100"
                )}
              >
                <p className="font-bold text-sm">{s.name}</p>
                <p className="text-xs opacity-70">Roll: {s.roll_no}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {selectedStudent ? (
            <>
              <div className="admin-card no-print">
                <h2 className="font-bold mb-4">{editingFee ? 'Update Record' : 'Record Payment'}</h2>
                <form onSubmit={handleAdd} className="grid grid-cols-3 gap-4">
                  <input type="number" placeholder="Amount (₹)" required className="p-3 border rounded-xl" value={newFee.amount} onChange={e => setNewFee({...newFee, amount: parseFloat(e.target.value)})} />
                  <select className="p-3 border rounded-xl" value={newFee.status} onChange={e => setNewFee({...newFee, status: e.target.value})}>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                  <input type="date" className="p-3 border rounded-xl" value={newFee.date} onChange={e => setNewFee({...newFee, date: e.target.value})} />
                  <div className="col-span-3 flex gap-2">
                    <button className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">
                      {editingFee ? 'Update Transaction' : 'Record Transaction'}
                    </button>
                    {editingFee && <button type="button" onClick={() => { setEditingFee(null); setNewFee({amount:0, status:'Paid', date: new Date().toISOString().split('T')[0]}); }} className="px-6 py-3 border rounded-xl font-bold">Cancel</button>}
                  </div>
                </form>
              </div>

              <div className="admin-card p-0 overflow-hidden">
                <div className="p-6 bg-slate-50 border-b print-only">
                  <h2 className="text-xl font-bold text-center uppercase tracking-widest">Fee Receipt</h2>
                  <p className="text-center text-sm text-slate-500">ST. XAVIER'S INTERNATIONAL SCHOOL</p>
                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Student:</strong> {students.find(s => s.id === selectedStudent)?.name}</div>
                    <div><strong>Roll No:</strong> {students.find(s => s.id === selectedStudent)?.roll_no}</div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[600px] md:min-w-0">
                    <thead className="bg-slate-50">
                      <tr>
                      <th className="px-6 py-4 font-bold">Date</th>
                      <th className="px-6 py-4 font-bold">Amount</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                      <th className="px-6 py-4 font-bold no-print">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {fees.map(f => (
                      <tr key={f.id}>
                        <td className="px-6 py-4">{f.date}</td>
                        <td className="px-6 py-4 font-bold">₹{f.amount}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2 py-1 rounded-lg font-bold text-xs uppercase",
                            f.status === 'Paid' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          )}>{f.status}</span>
                        </td>
                        <td className="px-6 py-4 no-print">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(f)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => setConfirmDelete(f.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            </>
          ) : (
            <div className="admin-card h-full flex items-center justify-center text-slate-400">
              Select a student to manage fees
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState({ email: '', password: '', role: 'admin' });
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = () => fetch('/api/users').then(res => res.json()).then(setUsers);
  useEffect(() => { fetchUsers(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingUser ? 'PUT' : 'POST';
    const url = editingUser ? `/api/users/${editingUser.id}` : '/api/users';
    
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    });
    const data = await res.json();
    
    if (res.ok && data.success) {
      setShowAdd(false);
      setEditingUser(null);
      setNewUser({ email: '', password: '', role: 'admin' });
      fetchUsers();
    } else {
      setError('Failed to save user: ' + (data.message || 'Unknown error'));
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setNewUser({ email: user.email, password: '', role: user.role });
    setShowAdd(true);
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchUsers();
      } else {
        setError('Failed to delete: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      setError('Error deleting: ' + error.message);
    }
    setConfirmDelete(null);
  };

  return (
    <AdminLayout>
      <ConfirmDialog 
        isOpen={confirmDelete !== null}
        title="Delete User?"
        message="Are you sure you want to delete this admin user?"
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold">User Management</h1>
        <button onClick={() => { setEditingUser(null); setNewUser({ email: '', password: '', role: 'admin' }); setShowAdd(true); }} className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
          <Plus className="w-5 h-5" /> Add New Admin
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {users.map(u => (
          <div key={u.id} className="admin-card flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                {u.email[0].toUpperCase()}
              </div>
              <div>
                <p className="font-bold">{u.email}</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">{u.role}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(u)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><Edit className="w-4 h-4" /></button>
              <button onClick={() => setConfirmDelete(u.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-md">
              <h2 className="text-2xl font-bold mb-6">{editingUser ? 'Edit Admin User' : 'Add Admin User'}</h2>
              <form onSubmit={handleAdd} className="space-y-4">
                <input type="email" placeholder="Email Address" required className="w-full p-3 border rounded-xl" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                <input type="password" placeholder={editingUser ? "New Password (leave blank to keep)" : "Password"} required={!editingUser} className="w-full p-3 border rounded-xl" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-3 border rounded-xl font-bold">Cancel</button>
                  <button className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">{editingUser ? 'Update User' : 'Create User'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/results" element={<AdminResults />} />
        <Route path="/admin/fees" element={<AdminFees />} />
        <Route path="/admin/posts" element={<AdminCMS />} />
        <Route path="/admin/users" element={<AdminUsers />} />
      </Routes>
      <Footer />
    </Router>
  );
}
