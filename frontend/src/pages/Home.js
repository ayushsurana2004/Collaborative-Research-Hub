import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const Home = () => {
  const [highlights, setHighlights] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchHighlights = async () => {
    try {
      const url = searchTerm
        ? `/research/highlights?search=${searchTerm}`
        : `/research/highlights`;
      const response = await API.get(url);
      setHighlights(response.data);
    } catch (error) {
      console.error('Error fetching highlights:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHighlights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchHighlights();
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow">Collaborative Research Hub</h1>
        <p className="text-xl mb-8">Connect with professors and students for collaborative research opportunities</p>
        <Link to="/register" className="inline-block bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-darker transition">
          Get Started
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4">🔍 Search Research Works</h2>
          <form onSubmit={handleSearch} className="flex gap-3 flex-wrap">
            <input
              type="text"
              className="flex-1 min-w-[200px] px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary outline-none"
              placeholder="Enter keywords to search for research"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition">
              Search
            </button>
          </form>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4">📢 Research Highlights</h2>
          {loading ? (
            <div className="text-center py-12 text-white text-lg">Loading...</div>
          ) : highlights.length > 0 ? (
            highlights.map((highlight) => (
              <div key={highlight._id} className="bg-highlight-bg text-gray-900 p-5 rounded-xl mb-5 shadow hover:shadow-lg transition hover:scale-[1.01]">
                <h3 className="text-xl font-bold text-highlight-text mb-2">{highlight.title}</h3>
                <p className="mb-2">{highlight.summary}</p>
                {highlight.contributors && (
                  <p className="mb-1"><strong>👨‍🏫 Contributors:</strong> {highlight.contributors}</p>
                )}
                <p className="text-sm text-gray-600">
                  <strong>📝 Posted by:</strong> {highlight.posted_by?.name || 'Unknown'} |
                  📅 {new Date(highlight.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            ))
          ) : (
            <div className="bg-sky-100 text-sky-800 rounded-lg p-5 text-center">No research highlights available yet. Stay tuned!</div>
          )}
        </div>

        <div className="bg-white rounded-xl p-8 text-center shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">🚀 Join our Research Community!</h2>
          <p className="text-gray-600 mb-6">Connect with professors and students for collaborative research opportunities.</p>
          <Link to="/register" className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition">
            Go to Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
