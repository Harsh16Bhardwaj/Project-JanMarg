"use client";
import React, { useState } from "react";
import { 
  ArrowUp, 
  ArrowDown, 
  MessageCircle, 
  Share2, 
  MapPin, 
  Clock, 
  Eye,
  Filter,
  TrendingUp,
  Calendar,
  Search,
  Heart,
  Bookmark,
  MoreHorizontal
} from "lucide-react";

// Mock feed data
const mockFeedData = [
  {
    id: "1",
    slug: "pothole-main-road-ranchi",
    title: "Massive Pothole Damaging Vehicles on Main Road",
    description: "This huge pothole has been causing severe damage to vehicles for weeks. Multiple accidents have occurred due to this. Urgent repair needed before monsoon.",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    location: "Main Road, Ranchi Central",
    ward: { name: "Ranchi Central", slug: "ranchi-central" },
    issueType: { name: "Road Issues", color: "#DC2626" },
    author: { name: "Rajesh Kumar", isAnonymous: false },
    upvotes: 142,
    downvotes: 8,
    comments: 23,
    views: 1247,
    status: "PENDING",
    createdAt: "2025-09-04T08:30:00Z",
    isBookmarked: false,
    userVote: null // 'up', 'down', or null
  },
  {
    id: "2", 
    slug: "street-light-outage-kadma",
    title: "Complete Street Light Outage in Residential Area",
    description: "All street lights in Block C residential area have been non-functional for over a week. This is creating safety issues especially for women and children.",
    imageUrl: null,
    location: "Block C, Kadma Housing Complex",
    ward: { name: "Kadma", slug: "kadma" },
    issueType: { name: "Street Lights", color: "#F59E0B" },
    author: { name: "Anonymous", isAnonymous: true },
    upvotes: 89,
    downvotes: 2,
    comments: 15,
    views: 567,
    status: "UNDER_REVIEW",
    createdAt: "2025-09-03T19:45:00Z",
    isBookmarked: true,
    userVote: "up"
  },
  {
    id: "3",
    slug: "garbage-overflow-bariatu",
    title: "Garbage Overflow at Community Dumpster",
    description: "The community dumpster is overflowing and garbage is scattered all around. This is attracting stray animals and creating unhygienic conditions.",
    imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop",
    location: "Near Community Center, Bariatu",
    ward: { name: "Bariatu", slug: "bariatu" },
    issueType: { name: "Garbage Collection", color: "#059669" },
    author: { name: "Priya Singh", isAnonymous: false },
    upvotes: 67,
    downvotes: 5,
    comments: 12,
    views: 892,
    status: "IN_PROGRESS",
    createdAt: "2025-09-02T14:20:00Z",
    isBookmarked: false,
    userVote: null
  },
  {
    id: "4",
    slug: "water-leakage-hindpiri",
    title: "Major Water Pipeline Leakage Wasting Precious Water",
    description: "A major water pipeline has been leaking for days, causing water wastage and making the road slippery. Immediate attention required to prevent water shortage.",
    imageUrl: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=600&h=400&fit=crop",
    location: "Near School, Hindpiri Main Road",
    ward: { name: "Hindpiri", slug: "hindpiri" },
    issueType: { name: "Water Supply", color: "#3B82F6" },
    author: { name: "Mohammed Ali", isAnonymous: false },
    upvotes: 234,
    downvotes: 12,
    comments: 45,
    views: 1876,
    status: "ASSIGNED",
    createdAt: "2025-09-01T11:15:00Z",
    isBookmarked: true,
    userVote: "up"
  }
];

const Feed = () => {
  const [feedData, setFeedData] = useState(mockFeedData);
  const [filter, setFilter] = useState("all"); // all, trending, recent, bookmarked
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWard, setSelectedWard] = useState("all");

  const wards = ["all", "ranchi-central", "kadma", "bariatu", "hindpiri", "doranda"];

  const getStatusColor = (status) => {
    const colors = {
      PENDING: "bg-yellow-100 text-yellow-800",
      UNDER_REVIEW: "bg-blue-100 text-blue-800", 
      ASSIGNED: "bg-purple-100 text-purple-800",
      IN_PROGRESS: "bg-orange-100 text-orange-800",
      COMPLETED: "bg-green-100 text-green-800",
      REJECTED: "bg-red-100 text-red-800"
    };
    return colors[status] || colors.PENDING;
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const handleVote = (postId, voteType) => {
    setFeedData(prev => prev.map(post => {
      if (post.id === postId) {
        let newUpvotes = post.upvotes;
        let newDownvotes = post.downvotes;
        let newUserVote = voteType;

        // Remove previous vote
        if (post.userVote === 'up') newUpvotes--;
        if (post.userVote === 'down') newDownvotes--;

        // Add new vote
        if (voteType === 'up' && post.userVote !== 'up') {
          newUpvotes++;
        } else if (voteType === 'down' && post.userVote !== 'down') {
          newDownvotes++;
        } else if (voteType === post.userVote) {
          newUserVote = null; // Remove vote if clicking same vote
        }

        return {
          ...post,
          upvotes: newUpvotes,
          downvotes: newDownvotes,
          userVote: newUserVote
        };
      }
      return post;
    }));
  };

  const toggleBookmark = (postId) => {
    setFeedData(prev => prev.map(post => 
      post.id === postId ? { ...post, isBookmarked: !post.isBookmarked } : post
    ));
  };

  const filteredData = feedData
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesWard = selectedWard === "all" || post.ward.slug === selectedWard;
      const matchesFilter = filter === "all" || 
                           (filter === "bookmarked" && post.isBookmarked) ||
                           (filter === "trending" && post.upvotes > 100) ||
                           (filter === "recent" && new Date(post.createdAt) > new Date(Date.now() - 24*60*60*1000));
      
      return matchesSearch && matchesWard && matchesFilter;
    })
    .sort((a, b) => {
      if (filter === "trending") {
        return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Community Feed</h1>
        <p className="text-slate-600">
          Stay updated with civic issues reported by your community
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Ward Filter */}
          <select
            value={selectedWard}
            onChange={(e) => setSelectedWard(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="all">All Wards</option>
            {wards.slice(1).map(ward => (
              <option key={ward} value={ward}>
                {ward.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </option>
            ))}
          </select>

          {/* Sort Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="all">All Posts</option>
            <option value="recent">Recent (24h)</option>
            <option value="trending">Trending</option>
            <option value="bookmarked">Bookmarked</option>
          </select>

          {/* Results */}
          <div className="flex items-center justify-center text-sm text-slate-600 bg-slate-50 rounded-lg px-4 py-2">
            {filteredData.length} issues
          </div>
        </div>

        {/* Quick Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {["all", "recent", "trending", "bookmarked"].map(filterType => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                filter === filterType
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {filterType === "all" && "All"}
              {filterType === "recent" && "Recent"}
              {filterType === "trending" && "Trending"}
              {filterType === "bookmarked" && "Bookmarked"}
            </button>
          ))}
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
        {filteredData.map((post) => (
          <div key={post.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
            {/* Post Header */}
            <div className="p-6 pb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {post.author.isAnonymous ? "?" : post.author.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">
                      {post.author.isAnonymous ? "Anonymous" : post.author.name}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span>{formatTimeAgo(post.createdAt)}</span>
                      <span>•</span>
                      <MapPin size={12} />
                      <span>{post.location}</span>
                    </div>
                  </div>
                </div>
                <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {/* Post Content */}
              <h2 className="text-xl font-bold text-slate-800 mb-2">{post.title}</h2>
              <p className="text-slate-600 mb-4">{post.description}</p>

              {/* Tags */}
              <div className="flex items-center gap-3 mb-4">
                <span 
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: post.issueType.color }}
                >
                  {post.issueType.name}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                  {post.status.replace('_', ' ')}
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                  {post.ward.name}
                </span>
              </div>
            </div>

            {/* Post Image */}
            {post.imageUrl && (
              <div className="px-6 pb-4">
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            )}

            {/* Post Actions */}
            <div className="px-6 py-4 border-t border-gray-100 bg-slate-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Voting */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleVote(post.id, 'up')}
                      className={`p-2 rounded-lg transition-colors ${
                        post.userVote === 'up' 
                          ? 'bg-emerald-100 text-emerald-600' 
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ArrowUp size={18} />
                    </button>
                    <span className="font-medium text-slate-800 min-w-[2rem] text-center">
                      {post.upvotes - post.downvotes}
                    </span>
                    <button
                      onClick={() => handleVote(post.id, 'down')}
                      className={`p-2 rounded-lg transition-colors ${
                        post.userVote === 'down' 
                          ? 'bg-red-100 text-red-600' 
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ArrowDown size={18} />
                    </button>
                  </div>

                  {/* Comments */}
                  <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600">
                    <MessageCircle size={18} />
                    <span>{post.comments}</span>
                  </button>

                  {/* Share */}
                  <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600">
                    <Share2 size={18} />
                    <span>Share</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* Views */}
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <Eye size={14} />
                    <span>{post.views}</span>
                  </div>

                  {/* Bookmark */}
                  <button
                    onClick={() => toggleBookmark(post.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      post.isBookmarked 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredData.length === 0 && (
        <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
          <Search className="mx-auto mb-4 text-gray-400" size={48} />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No issues found</h3>
          <p className="text-slate-600 mb-6">
            Try adjusting your search terms or filters
          </p>
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
            Report New Issue
          </button>
        </div>
      )}
    </div>
  );
};

export default Feed;
