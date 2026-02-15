import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import AuthContext from '../context/AuthContext';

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
      setPosts(res.data);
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
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">🗣️ Community Forum</h1>
      {message.text && (
        <div className={`mb-4 p-3 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="flex border-b-2 border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('browse')}
          className={`px-6 py-3 font-semibold border-b-2 -mb-0.5 transition ${
            activeTab === 'browse' ? 'text-primary border-primary' : 'text-gray-500 border-transparent hover:text-gray-700'
          }`}
        >
          Browse Discussions
        </button>
        <button
          onClick={() => setActiveTab('new')}
          className={`px-6 py-3 font-semibold border-b-2 -mb-0.5 transition ${
            activeTab === 'new' ? 'text-primary border-primary' : 'text-gray-500 border-transparent hover:text-gray-700'
          }`}
        >
          Start a Discussion
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {activeTab === 'browse' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Browse Discussions</h3>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Filter by Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            {posts.length === 0 && (
              <p className="text-gray-500">No discussions in this category. Be the first to start one!</p>
            )}
            {posts.map((post) => (
              <details key={post._id} className="border border-gray-200 rounded-lg mb-3 overflow-hidden">
                <summary className="px-4 py-3 cursor-pointer font-medium text-gray-800 hover:bg-gray-50">
                  📝 {post.title} — by {post.author_id?.name} ({post.author_id?.role})
                </summary>
                <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 text-sm">
                  <p className="text-gray-600">Category: {post.category}</p>
                  <p className="text-gray-500">Posted: {new Date(post.createdAt).toLocaleString()}</p>
                  <p className="mt-2 text-gray-800 whitespace-pre-wrap">{post.content}</p>
                </div>
              </details>
            ))}
          </div>
        )}

        {activeTab === 'new' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Start a New Discussion</h3>
            <form onSubmit={handlePost} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                <select
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none min-h-[200px]"
                  required
                />
              </div>
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50" disabled={loading}>
                Post Discussion
              </button>
            </form>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Link to={user?.role === 'student' ? '/student-dashboard' : user?.role === 'professor' ? '/professor-dashboard' : '/admin-dashboard'} className="text-primary font-semibold hover:underline">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Forum;
