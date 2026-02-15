import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';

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
      setRecommendations(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPartners = async () => {
    try {
      const res = await API.get(`/users/find/partners`);
      setPartners(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCollaborations = async () => {
    try {
      const res = await API.get(`/collaborations/active`);
      setCollaborations(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPending = async () => {
    try {
      const res = await API.get(`/collaborations/pending-student`);
      setPending(res.data);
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
      setSearchProfessors(res.data);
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
    { id: 'profile', label: '👤 Profile' },
    { id: 'professors', label: '🔍 Find Professors' },
    { id: 'partners', label: '👥 Research Partners' },
    { id: 'collaborations', label: '🤝 My Collaborations' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">🎓 Student Dashboard</h1>
      {message.text && (
        <div className={`mb-4 p-3 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="flex border-b-2 border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-semibold border-b-2 -mb-0.5 transition ${
              activeTab === tab.id
                ? 'text-primary border-primary'
                : 'text-gray-500 border-transparent hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Department</label>
              <input
                type="text"
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Research Interests</label>
              <textarea
                value={profile.research_interests}
                onChange={(e) => setProfile({ ...profile, research_interests: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none min-h-[100px]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Experience Level</label>
              <select
                value={profile.experience_level}
                onChange={(e) => setProfile({ ...profile, experience_level: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50" disabled={loading}>
              Save Profile
            </button>
          </form>
        )}

        {activeTab === 'professors' && (
          <div className="space-y-6">
            {!user?.research_interests && (
              <p className="text-amber-700 bg-amber-50 p-3 rounded-lg">Complete your profile with research interests to get recommendations.</p>
            )}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">🔬 Professor Recommendations</h3>
              {recommendations.length === 0 && user?.research_interests && (
                <p className="text-gray-500">No matching professors. Update interests for better matches.</p>
              )}
              {recommendations.map((prof) => (
                <div key={prof._id} className="flex justify-between items-start p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-800">👨‍🏫 {prof.name}</h4>
                    <p className="text-sm text-gray-600">🏛️ {prof.department}</p>
                    <p className="text-sm text-gray-600">🔬 {prof.research_interests}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-semibold">{prof.compatibility}% match</span>
                    <button onClick={() => sendRequest(prof._id)} className="bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-primary-dark">
                      Request
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <hr />
            <form onSubmit={handleSearchProfessors} className="flex gap-2">
              <input
                type="text"
                placeholder="Search by name or research field"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              />
              <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-dark">Search</button>
            </form>
            {searchProfessors.map((prof) => (
              <div key={prof._id} className="flex justify-between items-start p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-semibold">👨‍🏫 {prof.name}</h4>
                  <p className="text-sm text-gray-600">🏛️ {prof.department} · 🔬 {prof.research_interests}</p>
                </div>
                <button onClick={() => sendRequest(prof._id)} className="bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-primary-dark">Request</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'partners' && (
          <div>
            {(!user?.department || !user?.research_interests) && (
              <p className="text-amber-700 bg-amber-50 p-3 rounded-lg mb-4">Complete department and research interests to find partners.</p>
            )}
            <h3 className="text-lg font-semibold text-gray-800 mb-4">👥 Research Partners</h3>
            {partners.length === 0 && user?.research_interests && (
              <p className="text-gray-500">No matching student partners.</p>
            )}
            {partners.map((p) => (
              <div key={p._id} className="flex justify-between items-start p-4 border border-gray-200 rounded-lg mb-3">
                <div>
                  <h4 className="font-semibold">🎓 {p.name}</h4>
                  <p className="text-sm text-gray-600">🏛️ {p.department} · 🔬 {p.research_interests}</p>
                  <p className="text-sm text-gray-500">📈 {p.experience_level}</p>
                </div>
                <span className="text-primary font-semibold">{p.compatibility}% match</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'collaborations' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">🤝 Active Collaborations</h3>
              {collaborations.length === 0 && (
                <p className="text-gray-500">No active collaborations. Use Find Professors to connect.</p>
              )}
              {collaborations.map((c) => (
                <div key={c._id} className="p-4 border border-gray-200 rounded-lg mb-3">
                  <h4 className="font-semibold">👨‍🏫 {c.professor_id?.name}</h4>
                  <p className="text-sm text-gray-600">🏛️ {c.professor_id?.department} · 🔬 {c.professor_id?.research_interests}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">⏳ Pending Requests</h3>
              {pending.length === 0 && <p className="text-gray-500">No pending requests.</p>}
              {pending.map((r) => (
                <div key={r._id} className="p-4 border border-amber-200 rounded-lg mb-3 bg-amber-50/50">
                  <h4 className="font-semibold">⏳ Request to {r.professor_id?.name}</h4>
                  <p className="text-sm text-gray-600">🏛️ {r.professor_id?.department} · Status: Pending</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Link to="/forum" className="text-primary font-semibold hover:underline">🗣️ Community Forum</Link>
      </div>
    </div>
  );
};

export default StudentDashboard;
