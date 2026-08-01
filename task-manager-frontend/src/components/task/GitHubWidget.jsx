import React, { useState, useEffect } from 'react';
import { getGitHubUserProfile } from '../../api/githubApi';
import { Spinner } from '../ui/Spinner';

export const GitHubWidget = ({ defaultUsername = 'haseeb-malik' }) => {
  const [username, setUsername] = useState(defaultUsername);
  const [searchQuery, setSearchQuery] = useState(defaultUsername);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async (targetUser) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getGitHubUserProfile(targetUser);
      setProfile(data);
    } catch (err) {
      setError('GitHub user not found');
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile(username);
  }, [username]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setUsername(searchQuery.trim());
    }
  };

  return (
    <div className="bg-white text-slate-900 rounded-xl p-5 mb-6 shadow-xs border border-slate-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Header & Search */}
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
              API Integration
            </span>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">GitHub Profile stats</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">live real-time developer metrics via GitHub REST API.</p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Search GitHub username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-48"
          />
          <button
            type="submit"
            className="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors cursor-pointer"
          >
            Fetch Profile
          </button>
        </form>
      </div>

      <hr className="border-slate-100 my-4" />

      {/* Widget Body */}
      {loading ? (
        <Spinner size="sm" />
      ) : error ? (
        <p className="text-xs text-red-500 font-medium">{error}</p>
      ) : profile ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={profile.avatar_url} alt={profile.login} className="w-10 h-10 rounded-full border border-slate-200" />
            <div>
              <h4 className="text-sm font-semibold text-slate-900">{profile.name || profile.login}</h4>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-indigo-600 hover:underline font-medium"
              >
                @{profile.login}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-600">
            <div>
              <span className="block text-slate-400 text-[10px] uppercase font-semibold">Public Repos</span>
              <span className="text-sm font-bold text-slate-900">{profile.public_repos}</span>
            </div>
            <div>
              <span className="block text-slate-400 text-[10px] uppercase font-semibold">Followers</span>
              <span className="text-sm font-bold text-slate-900">{profile.followers}</span>
            </div>
            <div>
              <span className="block text-slate-400 text-[10px] uppercase font-semibold">Following</span>
              <span className="text-sm font-bold text-slate-900">{profile.following}</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};