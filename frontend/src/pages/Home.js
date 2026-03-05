import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { Search, Megaphone, User, ArrowRight, HelpCircle, GraduationCap, BookOpen } from 'lucide-react';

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
      setHighlights(Array.isArray(response.data) ? response.data : []);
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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-academic-navy mb-8 leading-tight">
            Accelerate Your <br />
            <span className="italic">Research Journey</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            A prestigious ecosystem connecting distinguished faculty and ambitious scholars for the next generation of collaborative breakthroughs.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="btn-academic px-8 py-3">
              Join the Hub
            </Link>
            <a href="#search" className="btn-academic-outline px-8 py-3">
              Explore Catalog
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Search Bar (Library Catalog Style) */}
        <div id="search" className="academic-card p-1 max-w-4xl mx-auto mb-20">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-0">
            <div className="flex-1 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                className="w-full pl-16 pr-6 py-5 bg-white outline-none text-gray-900 placeholder:text-gray-400"
                placeholder="Search publications, keywords, or research fields..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button type="submit" className="bg-academic-navy text-white px-10 py-5 transition-colors hover:bg-academic-navy-light font-medium uppercase tracking-wider text-sm">
              Search Catalog
            </button>
          </form>
        </div>

        {/* Highlights Section */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-12 border-b border-gray-200 pb-6">
            <h2 className="text-3xl font-serif text-academic-navy flex items-center gap-3">
              Institutional Highlights
            </h2>
            <div className="text-academic-slate text-sm font-medium uppercase tracking-widest">
              Current Research
            </div>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 academic-card animate-pulse bg-gray-50 border-gray-200"></div>
              ))}
            </div>
          ) : highlights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {(highlights || []).map((highlight) => (
                <div key={highlight._id} className="academic-card academic-card-hover p-8 flex flex-col group">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-academic-gold mb-4">
                    Bulletin / {new Date(highlight.createdAt).getFullYear()}
                  </div>
                  <h3 className="text-xl font-serif text-academic-navy mb-4 group-hover:text-blue-900 transition-colors leading-snug">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 mb-8 flex-1 line-clamp-4 leading-relaxed text-base italic">
                    "{highlight.summary}"
                  </p>
                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-academic-navy text-xs font-bold border border-gray-200">
                        {highlight.posted_by?.name?.charAt(0) || 'U'}
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        {highlight.posted_by?.name || 'Faculty Member'}
                      </p>
                    </div>
                    <button className="text-academic-navy text-[10px] font-bold uppercase tracking-widest hover:text-blue-900 flex items-center gap-1 group/btn">
                      Read more <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 academic-card bg-gray-50">
              <HelpCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500 text-lg font-medium">No archived research matches your search criteria.</p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="academic-card p-16 text-center bg-gray-50 overflow-hidden relative border-academic-navy/10">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
            <GraduationCap className="w-full h-full text-academic-navy" />
          </div>
          <h2 className="text-4xl font-serif text-academic-navy mb-6">Contribute to the Archive</h2>
          <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto leading-relaxed italic">
            "Knowledge is the inheritance of the future. Join our community of scholars to preserve and advance the frontiers of human understanding."
          </p>
          <Link to="/register" className="btn-academic px-12 py-4">
            Enroll Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
