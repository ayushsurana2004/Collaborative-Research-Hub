import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';
import { 
  ArrowLeft, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle, 
  PenTool, 
  Layout, 
  Users, 
  GraduationCap, 
  Clock, 
  ChevronDown, 
  Sparkles,
  Loader2
} from 'lucide-react';

const CATEGORIES = ['All', 'General Research', 'Funding', 'Publication Help', 'Research Groups'];

const Forum = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('browse');
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('All');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [postCategory, setPostCategory] = useState('General Research');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    try {
      const url = category === 'All'
        ? `/forum/posts`
        : `/forum/posts?category=${encodeURIComponent(category)}`;
      const res = await API.get(url);
      setPosts(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const handlePost = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await API.post(`/forum/posts`, {
        title,
        content,
        category: postCategory
      });
      setMessage({ type: 'success', text: 'Discussion posted!' });
      setTitle('');
      setContent('');
      setPostCategory('General Research');
      fetchPosts();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Post failed' });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pt-32 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-4xl font-serif text-academic-navy tracking-tight">Institutional Forum</h1>
          <p className="text-gray-500 mt-2 font-medium italic">Share scholarly insights, engage in academic discourse, and collaborate with peers.</p>
        </div>
        <Link 
          to={user?.role === 'student' ? '/student-dashboard' : user?.role === 'professor' ? '/professor-dashboard' : '/admin-dashboard'} 
          className="btn-academic-outline flex items-center gap-2 px-6 py-3"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Dashboard
        </Link>
      </div>

      {message.text && (
        <div className={`mb-10 p-5 rounded-lg flex items-center gap-3 animate-slide-in ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-700 border border-green-100' 
            : 'bg-red-50 text-red-700 border border-red-100'
        }`}>
          <span>{message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}</span>
          <span className="font-medium">{message.text}</span>
        </div>
      )}

      {/* Academic Tabs */}
      <div className="flex flex-wrap border-b border-gray-200 mb-12">
        <button
          onClick={() => setActiveTab('browse')}
          className={`px-8 py-4 font-bold transition-all duration-200 text-sm border-b-2 -mb-[2px] ${
            activeTab === 'browse'
              ? 'border-academic-navy text-academic-navy'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Browse Scholarly Discussions
        </button>
        <button
          onClick={() => setActiveTab('new')}
          className={`px-8 py-4 font-bold transition-all duration-200 text-sm border-b-2 -mb-[2px] ${
            activeTab === 'new'
              ? 'border-academic-navy text-academic-navy'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Initiate New Topic
        </button>
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'browse' && (
          <div className="space-y-12">
            <div className="max-w-xs">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Research Category Filter</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-academic appearance-none cursor-pointer pr-12 font-medium"
                >
                  {(CATEGORIES || []).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                   <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {posts.length === 0 ? (
              <div className="text-center py-24 academic-card border-dashed bg-gray-50/30">
                <p className="text-gray-400 font-medium italic">No active discussions were found in this repository.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {(posts || []).map((post) => (
                  <details key={post._id} className="group academic-card overflow-hidden academic-card-hover transition-all duration-300">
                    <summary className="px-8 py-8 cursor-pointer list-none flex justify-between items-center group-open:bg-gray-50/50">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-gray-50 border border-gray-200 text-academic-navy rounded flex items-center justify-center font-serif text-2xl font-bold">
                          {post.author_id?.name?.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-2xl font-serif text-academic-navy group-hover:text-blue-900 transition-colors tracking-tight">{post.title}</h4>
                          <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-2 font-bold tracking-widest uppercase">
                            <span className="text-academic-gold italic border-b border-academic-gold/20">{post.author_id?.name}</span> 
                            <span className="opacity-30">|</span> 
                            <span className="text-gray-400">{post.author_id?.role}</span>
                            <span className="opacity-30">|</span>
                            <span className="text-academic-gold/70">{post.category}</span>
                          </p>
                        </div>
                      </div>
                      <ChevronDown className="text-gray-300 group-open:rotate-180 transition-transform w-5 h-5" />
                    </summary>
                    <div className="px-10 py-10 border-t border-gray-100 bg-gray-50/30 animate-fade-in">
                      <p className="text-gray-700 font-serif leading-relaxed whitespace-pre-wrap text-lg italic border-l-2 border-academic-gold/30 pl-8">"{post.content}"</p>
                      <div className="mt-10 pt-6 border-t border-gray-100 text-[9px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-3">
                         <Clock className="w-3.5 h-3.5" />
                        Archived: {new Date(post.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'new' && (
          <div className="max-w-4xl">
            <div className="academic-card p-10">
              <h3 className="text-2xl font-serif text-academic-navy mb-10 flex items-center gap-3 border-b border-gray-100 pb-5">
                <PenTool className="w-6 h-6" /> Open Scholarly Topic
              </h3>
              <form onSubmit={handlePost} className="space-y-10">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Dissertation Summary / Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input-academic"
                    placeholder="Articulate your scholarly inquiry or topic summary..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Category</label>
                  <div className="relative">
                    <select
                      value={postCategory}
                      onChange={(e) => setPostCategory(e.target.value)}
                      className="input-academic appearance-none cursor-pointer pr-12 font-medium"
                    >
                      {(CATEGORIES || []).filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Full Scholarly Abstract / Content</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="input-academic min-h-[260px] resize-none italic"
                    placeholder="Elaborate on your inquiry in detail. Ensure citations and scholarly references are included where necessary..."
                    required
                  />
                </div>
                <button type="submit" className="btn-academic py-4 px-12 mt-4 text-sm uppercase tracking-widest font-bold" disabled={loading}>
                  {loading ? (
                     <span className="flex items-center gap-2">
                       <Loader2 className="w-5 h-5 animate-spin" /> Publishing...
                     </span>
                  ) : 'Publish Discussion'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Forum;
