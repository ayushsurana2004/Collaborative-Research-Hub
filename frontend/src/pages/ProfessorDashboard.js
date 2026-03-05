import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';
import { 
  User, 
  Inbox, 
  Handshake, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle, 
  Settings, 
  Building, 
  ChevronDown,
  Loader2,
  GraduationCap
} from 'lucide-react';

const ProfessorDashboard = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({ department: '', research_interests: '' });
  const [pendingRequests, setPendingRequests] = useState([]);
  const [collaborations, setCollaborations] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({ department: user.department || '', research_interests: user.research_interests || '' });
      fetchPending();
      fetchCollaborations();
    }
  }, [user]);

  const fetchPending = async () => {
    try {
      const res = await API.get(`/collaborations/pending`);
      setPendingRequests(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCollaborations = async () => {
    try {
      const res = await API.get(`/collaborations/active`);
      setCollaborations(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await API.put(`/users/profile`, profile);
      updateUser(res.data.user);
      setMessage({ type: 'success', text: 'Profile updated!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    }
    setLoading(false);
  };

  const updateStatus = async (requestId, status) => {
    try {
      await API.put(`/collaborations/request/${requestId}`, { status });
      setMessage({ type: 'success', text: status === 'accepted' ? 'Request accepted!' : 'Request rejected.' });
      fetchPending();
      fetchCollaborations();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed' });
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'requests', label: 'Requests', icon: <Inbox className="w-4 h-4" /> },
    { id: 'collaborations', label: 'Collaborations', icon: <Handshake className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pt-32 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-4xl font-serif text-academic-navy tracking-tight">Faculty Research Portal</h1>
          <p className="text-gray-500 mt-2 font-medium italic">Oversee academic profile, research candidate inquiries, and collaborative teams.</p>
        </div>
        <Link to="/forum" className="btn-academic-outline flex items-center gap-2 w-fit px-6">
          <MessageSquare className="w-4 h-4" /> Institutional Forum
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
        {(tabs || []).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 font-bold transition-all duration-200 text-sm flex items-center gap-2 border-b-2 -mb-[2px] ${
              activeTab === tab.id
                ? 'border-academic-navy text-academic-navy'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'profile' && (
          <div className="max-w-4xl">
            <div className="academic-card p-10">
              <h3 className="text-2xl font-serif text-academic-navy mb-10 flex items-center gap-3 border-b border-gray-100 pb-5">
                <Settings className="w-6 h-6" /> Faculty Profile Information
              </h3>
              <form onSubmit={handleSaveProfile} className="space-y-10">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Department</label>
                  <input
                    type="text"
                    value={profile.department}
                    onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                    className="input-academic"
                    placeholder="e.g. Department of Physics & Astronomy"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Research Field & Expertise</label>
                  <textarea
                    value={profile.research_interests}
                    onChange={(e) => setProfile({ ...profile, research_interests: e.target.value })}
                    className="input-academic min-h-[160px] resize-none italic"
                    placeholder="Articulate your current research objectives and the specific competencies you seek in prospective candidates..."
                  />
                </div>
                <button type="submit" className="btn-academic py-4 px-12 mt-4 text-sm uppercase tracking-widest font-bold" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Archiving...
                    </span>
                  ) : 'Update Faculty Profile'}
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-12">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
               <h3 className="text-2xl font-serif text-academic-navy">Research Inquiries</h3>
               <div className="bg-academic-gold/10 text-academic-gold text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest border border-academic-gold/20">
                 {pendingRequests.length} Outstanding
               </div>
            </div>
            
            {pendingRequests.length === 0 ? (
              <div className="text-center py-24 academic-card border-dashed bg-gray-50/30">
                <p className="text-gray-400 font-medium italic">No research candidacy requests are currently pending review.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {(pendingRequests || []).map((r) => (
                  <div key={r._id} className="academic-card academic-card-hover p-10 flex flex-col group">
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-14 h-14 bg-gray-50 border border-gray-200 text-academic-navy rounded flex items-center justify-center font-serif text-2xl font-bold">
                        {r.student_id?.name?.charAt(0)}
                      </div>
                      <span className="text-[9px] font-bold px-3 py-1.5 rounded bg-white border border-gray-100 text-gray-400 uppercase tracking-widest shadow-sm">
                        {r.student_id?.experience_level || 'General Scholar'}
                      </span>
                    </div>
                    <h4 className="text-2xl font-serif text-academic-navy mb-2 tracking-tight group-hover:text-blue-900 transition-colors">{r.student_id?.name}</h4>
                    <p className="text-[10px] text-gray-400 mb-6 uppercase tracking-widest font-bold">{r.student_id?.department}</p>
                    <div className="bg-gray-50/50 p-6 rounded mb-8 flex-1 italic border-l-2 border-academic-gold/30">
                       <p className="text-sm text-gray-600 font-serif leading-relaxed line-clamp-4">"{r.student_id?.research_interests}"</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-auto">
                      <button onClick={() => updateStatus(r._id, 'accepted')} className="btn-academic py-3 text-[10px] font-bold uppercase tracking-widest">
                        Approve Candidate
                      </button>
                      <button onClick={() => updateStatus(r._id, 'rejected')} className="btn-academic-outline py-3 text-[10px] font-bold uppercase tracking-widest !text-red-700 !border-red-100 hover:!bg-red-50">
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'collaborations' && (
          <div className="space-y-12">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-10">
              <h3 className="text-2xl font-serif text-academic-navy flex items-center gap-3">
                Research Teams
              </h3>
              <div className="text-[10px] font-bold text-green-600 tracking-widest uppercase italic">Active Directives</div>
            </div>
            {collaborations.length === 0 ? (
              <div className="text-center py-24 academic-card border-dashed bg-gray-50/30">
                <p className="text-gray-400 font-medium italic">No active research collaborations have been established.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(collaborations || []).map((c) => (
                  <div key={c._id} className="academic-card p-8 flex items-center gap-6 group academic-card-hover">
                    <div className="w-14 h-14 bg-academic-navy text-white rounded flex items-center justify-center font-serif text-2xl font-bold">
                      {c.student_id?.name?.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-academic-navy tracking-tight group-hover:text-blue-900 transition-colors uppercase">{c.student_id?.name}</h4>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1 italic">{c.student_id?.department}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessorDashboard;
