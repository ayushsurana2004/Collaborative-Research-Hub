import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle, 
  PenTool, 
  Layout, 
  Users, 
  GraduationCap, 
  Clock,
  Loader2,
  Trash2
} from 'lucide-react';

const AdminDashboard = () => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [contributors, setContributors] = useState('');
  const [highlights, setHighlights] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHighlights();
  }, []);

  const fetchHighlights = async () => {
    try {
      const res = await API.get(`/research/highlights`);
      setHighlights(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await API.post(`/research/highlights`, {
        title,
        summary,
        contributors
      });
      setMessage({ type: 'success', text: 'Research highlight posted!' });
      setTitle('');
      setSummary('');
      setContributors('');
      fetchHighlights();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Post failed' });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pt-32 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-4xl font-serif text-academic-navy tracking-tight">Institutional Controls</h1>
          <p className="text-gray-500 mt-2 font-medium italic">Curate research breakthroughs and oversee the academic discovery feed.</p>
        </div>
        <Link to="/forum" className="btn-academic-outline flex items-center gap-2 w-fit px-8 py-4">
          <MessageSquare className="w-4 h-4" /> Community Forum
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

      <div className="grid grid-cols-1 gap-16">
        {/* Post Form */}
        <div className="max-w-4xl">
          <div className="academic-card p-10">
            <h2 className="text-2xl font-serif text-academic-navy mb-10 flex items-center gap-3 border-b border-gray-100 pb-5">
              <PenTool className="w-6 h-6" /> Publish Research Highlight
            </h2>
            <form onSubmit={handlePost} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Discovery Thesis / Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input-academic"
                    placeholder="e.g. Advancements in Quantum Computing Architecture"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Abstract / Summary</label>
                  <textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="input-academic min-h-[160px] resize-none italic"
                    placeholder="Provide a formal abstract of the research breakthrough for institutional display..."
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Lead Research Contributors</label>
                  <input
                    type="text"
                    value={contributors}
                    onChange={(e) => setContributors(e.target.value)}
                    className="input-academic font-medium"
                    placeholder="e.g. Dr. Jane Smith, Robert Brown (Separate with commas)"
                  />
                </div>
              </div>
              <button type="submit" className="btn-academic py-4 px-12 mt-4 text-sm uppercase tracking-widest font-bold" disabled={loading}>
                {loading ? (
                   <span className="flex items-center gap-2">
                     <Loader2 className="w-5 h-5 animate-spin" /> Archiving...
                   </span>
                ) : 'Publish to Institutional Feed'}
              </button>
            </form>
          </div>
        </div>

        {/* Existing Highlights */}
        <div>
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-10">
            <h3 className="text-2xl font-serif text-academic-navy">Published Editorial Feed</h3>
            <div className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Archive Registry</div>
          </div>
          
          {highlights.length === 0 ? (
            <div className="text-center py-24 academic-card border-dashed bg-gray-50/30">
              <p className="text-gray-400 font-medium italic">The institutional research feed is currently vacant.</p>
            </div>
          ) : (
            <div className="space-y-10">
              {(highlights || []).map((h) => (
                <div key={h._id} className="academic-card p-10 group relative transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-serif text-academic-navy group-hover:text-blue-900 transition-colors tracking-tight max-w-2xl">{h.title}</h3>
                    <button className="text-red-700 hover:text-red-900 text-[10px] font-bold uppercase tracking-widest transition-colors py-2 px-4 bg-red-50 border border-red-100 rounded flex items-center gap-2">
                      <Trash2 className="w-3.5 h-3.5" /> Purge Entry
                    </button>
                  </div>
                  <p className="text-gray-600 font-serif leading-relaxed mb-8 text-lg italic border-l-2 border-academic-gold/30 pl-6">"{h.summary}"</p>
                  {h.contributors && (
                    <div className="flex items-center gap-3 text-academic-gold font-bold text-[10px] uppercase tracking-widest">
                      <Users className="w-4 h-4" /> <span className="underline underline-offset-4 decoration-academic-gold/30">{h.contributors}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
