import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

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
      setHighlights(res.data);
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
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">🛠️ Admin Dashboard</h1>
      {message.text && (
        <div className={`mb-4 p-3 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">📌 Add Research Highlight</h2>
        <form onSubmit={handlePost} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Research Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Summary</label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none min-h-[120px]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Contributors (comma-separated)</label>
            <input
              type="text"
              value={contributors}
              onChange={(e) => setContributors(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50" disabled={loading}>
            Post Highlight
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">📜 College Research Highlights</h2>
        {highlights.length === 0 && <p className="text-gray-500">No highlights yet.</p>}
        {highlights.map((h) => (
          <div key={h._id} className="border-b border-gray-200 py-4 last:border-0">
            <h3 className="font-semibold text-gray-800">{h.title}</h3>
            <p className="text-gray-600 mt-1">📄 {h.summary}</p>
            {h.contributors && <p className="text-sm text-gray-500 mt-1">👥 Contributors: {h.contributors}</p>}
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link to="/forum" className="text-primary font-semibold hover:underline">🗣️ Community Forum</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
