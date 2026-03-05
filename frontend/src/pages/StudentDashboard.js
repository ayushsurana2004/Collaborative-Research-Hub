import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';
import { 
  User, 
  Search, 
  Users, 
  Handshake, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle, 
  Settings, 
  Sparkles, 
  Building, 
  GraduationCap, 
  Clock, 
  ArrowRight,
  Lightbulb,
  ChevronDown,
  Loader2
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({ department: '', research_interests: '', experience_level: 'beginner' });
  const [recommendations, setRecommendations] = useState([]);
  const [partners, setPartners] = useState([]);
  const [collaborations, setCollaborations] = useState([]);
  const [pending, setPending] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchProfessors, setSearchProfessors] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        department: user.department || '',
        research_interests: user.research_interests || '',
        experience_level: user.experience_level || 'beginner'
      });
      fetchCollaborations();
      fetchPending();
    }
  }, [user]);

  useEffect(() => {
    if (user?.research_interests && activeTab === 'professors') {
      fetchRecommendations();
    }
  }, [user, activeTab]);

  useEffect(() => {
    if (user?.department && user?.research_interests && activeTab === 'partners') {
      fetchPartners();
    }
  }, [user, activeTab]);

  const fetchRecommendations = async () => {
    try {
      const res = await API.get(`/users/recommend/professors`);
      setRecommendations(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPartners = async () => {
    try {
      const res = await API.get(`/users/find/partners`);
      setPartners(Array.isArray(res.data) ? res.data : []);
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

  const fetchPending = async () => {
    try {
      const res = await API.get(`/collaborations/pending-student`);
      setPending(Array.isArray(res.data) ? res.data : []);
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
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    }
    setLoading(false);
  };

  const handleSearchProfessors = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    try {
      const res = await API.get(`/users/search/professors?query=${encodeURIComponent(searchQuery)}`);
      setSearchProfessors(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const sendRequest = async (professorId) => {
    try {
      await API.post(`/collaborations/request`, { professor_id: professorId });
      setMessage({ type: 'success', text: 'Collaboration request sent!' });
      fetchPending();
      fetchRecommendations();
      setSearchProfessors((prev) => prev.filter((p) => p._id !== professorId));
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Request failed' });
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'professors', label: 'Professors', icon: <Search className="w-4 h-4" /> },
    { id: 'partners', label: 'Partners', icon: <Users className="w-4 h-4" /> },
    { id: 'collaborations', label: 'Collaborations', icon: <Handshake className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pt-32 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-4xl font-serif text-academic-navy tracking-tight">Student Scholar Portal</h1>
          <p className="text-gray-500 mt-2 font-medium italic">Oversee your academic profile and collaborative research initiatives.</p>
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

      <div className="grid grid-cols-1 gap-12">
        <div className="min-h-[600px]">
          {activeTab === 'profile' && (
            <div className="max-w-4xl">
              <div className="academic-card p-10">
                <h3 className="text-2xl font-serif text-academic-navy mb-10 flex items-center gap-3 border-b border-gray-100 pb-5">
                  <User className="w-6 h-6" /> Scholar Profile Information
                </h3>
                <form onSubmit={handleSaveProfile} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Department</label>
                      <input
                        type="text"
                        value={profile.department}
                        onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                        className="input-academic"
                        placeholder="e.g. Department of Theoretical Physics"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Primary Research Interests</label>
                      <textarea
                        value={profile.research_interests}
                        onChange={(e) => setProfile({ ...profile, research_interests: e.target.value })}
                        className="input-academic min-h-[160px] resize-none italic"
                        placeholder="List your primary research domains and specific areas of inquiry..."
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Scholar Standing</label>
                      <div className="relative">
                        <select
                          value={profile.experience_level}
                          onChange={(e) => setProfile({ ...profile, experience_level: e.target.value })}
                          className="input-academic appearance-none cursor-pointer pr-10 font-medium bg-white"
                        >
                          <option value="beginner">Junior Scholar (Undergraduate)</option>
                          <option value="intermediate">Intermediate Researcher</option>
                          <option value="advanced">Advanced Specialist (Post-Grad)</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="btn-academic py-4 px-12 mt-4 text-sm uppercase tracking-widest font-bold" disabled={loading}>
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" /> Archiving...
                      </span>
                    ) : 'Update Scholar Profile'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'professors' && (
            <div className="space-y-16">
              {!user?.research_interests && (
                <div className="bg-blue-50 border border-blue-100 p-8 rounded-lg flex gap-6 items-start max-w-4xl mx-auto">
                  <Lightbulb className="w-6 h-6 text-blue-800 shrink-0" />
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Scholar Profile Incomplete</h4>
                    <p className="text-blue-700 text-sm italic">Define your research interests in the Profile tab to enable institutional matchmaking with faculty members.</p>
                  </div>
                </div>
              )}
              
              <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h3 className="text-2xl font-serif text-academic-navy flex items-center gap-3">
                    Recommended Faculty
                  </h3>
                  <div className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Matchmaking System</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {recommendations.length === 0 && user?.research_interests && (
                    <p className="text-gray-400 italic py-4">Querying faculty database for compatible specialists...</p>
                  )}
                  {(recommendations || []).map((prof) => (
                    <div key={prof._id} className="academic-card academic-card-hover p-8 flex flex-col group">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 rounded bg-gray-50 flex items-center justify-center text-academic-navy border border-gray-100 font-serif font-bold text-xl">
                          {prof.name.charAt(0)}
                        </div>
                        <div className="bg-academic-gold/10 border border-academic-gold/20 text-academic-gold text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
                          {prof.compatibility}% Relevant
                        </div>
                      </div>
                      <h4 className="font-serif text-xl text-academic-navy mb-2 group-hover:text-blue-900 transition-colors">Prof. {prof.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Building className="w-3 h-3" /> {prof.department}
                      </p>
                      <p className="text-sm text-gray-600 mb-8 flex-1 italic line-clamp-3 leading-relaxed border-l-2 border-gray-100 pl-4">
                        "{prof.research_interests}"
                      </p>
                      <button onClick={() => sendRequest(prof._id)} className="w-full btn-academic text-xs py-3 mt-auto uppercase tracking-widest font-bold">
                        Request Consultation
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-16 border-t border-gray-200">
                <h3 className="text-2xl font-serif text-academic-navy mb-10">Faculty Directory</h3>
                <div className="max-w-4xl mx-auto">
                  <form onSubmit={handleSearchProfessors} className="academic-card p-1 flex flex-col md:flex-row gap-0 mb-12">
                    <div className="flex-1 relative">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search by faculty name, area of expertise, or department..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-14 pr-6 py-4 outline-none text-sm placeholder:italic"
                      />
                    </div>
                    <button type="submit" className="bg-academic-navy text-white px-8 py-4 transition-colors hover:bg-academic-navy-light text-xs font-bold uppercase tracking-widest">Search Directory</button>
                  </form>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(searchProfessors || []).map((prof) => (
                      <div key={prof._id} className="academic-card p-6 flex justify-between items-center group bg-gray-50/50">
                        <div>
                          <h4 className="font-serif text-lg text-academic-navy group-hover:text-blue-900 transition-colors">Prof. {prof.name}</h4>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{prof.department}</p>
                        </div>
                        <button onClick={() => sendRequest(prof._id)} className="btn-academic-outline !py-2 !px-5 !text-[10px] uppercase font-bold tracking-widest">
                          Consult
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'partners' && (
            <div className="space-y-12">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <h3 className="text-2xl font-serif text-academic-navy flex items-center gap-3">
                  Peer Scholars
                </h3>
                <div className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Collaborative Network</div>
              </div>
              {(!user?.department || !user?.research_interests) && (
                <div className="text-center py-20 academic-card border-dashed bg-gray-50/30">
                  <p className="text-gray-400 italic">Complete your institutional profile to identify peer scholars with overlapping research trajectories.</p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {(partners || []).map((p) => (
                  <div key={p._id} className="academic-card academic-card-hover p-8 flex flex-col group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded bg-gray-50 flex items-center justify-center text-academic-navy border border-gray-100 font-serif font-bold text-xl">
                        {p.name.charAt(0)}
                      </div>
                      <div className="text-academic-gold font-bold text-[10px] uppercase tracking-widest italic">{p.compatibility}% Similar</div>
                    </div>
                    <h4 className="font-serif text-xl text-academic-navy mb-1 group-hover:text-blue-900 transition-colors">{p.name}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-6">{p.department}</p>
                    <div className="mt-auto space-y-4">
                      <p className="text-sm text-gray-600 line-clamp-3 italic font-serif leading-relaxed">"{p.research_interests}"</p>
                      <div className="pt-4 flex items-center gap-3">
                        <span className="text-[9px] px-2.5 py-1 rounded bg-white border border-gray-200 text-gray-500 font-bold uppercase tracking-widest">
                          {p.experience_level}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'collaborations' && (
            <div className="space-y-16">
              <section>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-10">
                  <h3 className="text-2xl font-serif text-academic-navy flex items-center gap-3">
                    Active Research Projects
                  </h3>
                  <div className="text-[10px] font-bold text-green-600 tracking-widest uppercase">Verified Collaborations</div>
                </div>
                {collaborations.length === 0 ? (
                  <div className="text-center py-20 academic-card border-dashed bg-gray-50/30">
                    <p className="text-gray-400 italic font-medium">No formal research collaborations have been established. Coordinate with faculty through the directory.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {(collaborations || []).map((c) => (
                      <div key={c._id} className="academic-card p-8 flex items-center justify-between group">
                        <div className="flex items-center gap-6">
                          <div className="w-14 h-14 bg-academic-navy text-white rounded flex items-center justify-center font-serif text-2xl font-bold">
                            {c.professor_id?.name?.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-serif text-xl text-academic-navy group-hover:text-blue-900 transition-colors tracking-tight">Prof. {c.professor_id?.name}</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">{c.professor_id?.department}</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-green-700 bg-green-50 border border-green-100 px-3 py-1.5 rounded uppercase tracking-widest">Active Status</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-10">
                  <h3 className="text-2xl font-serif text-academic-navy flex items-center gap-3">
                    Collaboration Waitlist
                  </h3>
                  <div className="text-[10px] font-bold text-amber-600 tracking-widest uppercase">Pending Approval</div>
                </div>
                {pending.length === 0 ? (
                  <p className="text-gray-400 italic text-center py-10 bg-gray-50/50 rounded-lg border border-gray-100 border-dashed">No outstanding requests for research participation.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(pending || []).map((r) => (
                      <div key={r._id} className="academic-card p-6 flex justify-between items-center bg-gray-50/30">
                        <div>
                          <h4 className="font-serif text-lg text-academic-navy">Inquiry to {r.professor_id?.name}</h4>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 italic">{r.professor_id?.department}</p>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                           <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">Under Review</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
