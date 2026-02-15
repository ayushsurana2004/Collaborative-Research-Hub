import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';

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
      setPendingRequests(res.data);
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
    { id: 'profile', label: '👤 Profile' },
    { id: 'requests', label: '📩 Collaboration Requests' },
    { id: 'collaborations', label: '🤝 Active Collaborations' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">👨‍🏫 Professor Dashboard</h1>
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
              activeTab === tab.id ? 'text-primary border-primary' : 'text-gray-500 border-transparent hover:text-gray-700'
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
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50" disabled={loading}>
              Save Profile
            </button>
          </form>
        )}

        {activeTab === 'requests' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">📩 Pending Requests</h3>
            {pendingRequests.length === 0 && <p className="text-gray-500">No pending requests.</p>}
            {pendingRequests.map((r) => (
              <div key={r._id} className="p-4 border border-gray-200 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-800">🎓 {r.student_id?.name}</h4>
                <p className="text-sm text-gray-600">🏛️ {r.student_id?.department} · 🔬 {r.student_id?.research_interests}</p>
                <p className="text-sm text-gray-500">📈 {r.student_id?.experience_level || 'Not specified'}</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => updateStatus(r._id, 'accepted')} className="bg-green-600 text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-green-700">
                    ✅ Accept
                  </button>
                  <button onClick={() => updateStatus(r._id, 'rejected')} className="bg-red-600 text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-red-700">
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'collaborations' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">🤝 Active Collaborations</h3>
            {collaborations.length === 0 && <p className="text-gray-500">No active collaborations yet.</p>}
            {collaborations.map((c) => (
              <div key={c._id} className="p-4 border border-gray-200 rounded-lg mb-3">
                <h4 className="font-semibold">🎓 {c.student_id?.name}</h4>
                <p className="text-sm text-gray-600">🏛️ {c.student_id?.department} · 🔬 {c.student_id?.research_interests}</p>
                <p className="text-sm text-gray-500">📈 {c.student_id?.experience_level || 'Not specified'}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        <Link to="/forum" className="text-primary font-semibold hover:underline">🗣️ Community Forum</Link>
      </div>
    </div>
  );
};

export default ProfessorDashboard;
