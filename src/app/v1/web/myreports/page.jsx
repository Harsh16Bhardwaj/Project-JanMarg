"use client";
import React, { useState } from "react";
import { 
  Clock, 
  MapPin, 
  Eye, 
  MessageCircle, 
  ArrowUp, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Search,
  Filter,
  Calendar,
  MoreVertical
} from "lucide-react";

// Mock user reports data
const mockReports = [
  {
    id: "1",
    slug: "pothole-main-road-001",
    title: "Large Pothole on Main Road",
    description: "Deep pothole causing traffic issues and vehicle damage near bus stop",
    status: "IN_PROGRESS",
    issueType: { name: "Road Issues", nameHindi: "सड़क की समस्याएं" },
    ward: { name: "Ranchi Central" },
    latitude: 23.3441,
    longitude: 85.3096,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    upvotes: 24,
    comments: 8,
    views: 156,
    isAnonymous: false,
    createdAt: "2025-09-04T10:30:00Z",
    updatedAt: "2025-09-05T14:20:00Z"
  },
  {
    id: "2",
    slug: "street-light-kadma-002",
    title: "Street Light Not Working",
    description: "Multiple street lights are not functioning in the residential area, causing safety concerns",
    status: "PENDING",
    issueType: { name: "Street Lights", nameHindi: "स्ट्रीट लाइट" },
    ward: { name: "Kadma" },
    latitude: 23.3388,
    longitude: 85.3158,
    imageUrl: null,
    upvotes: 12,
    comments: 3,
    views: 89,
    isAnonymous: false,
    createdAt: "2025-09-03T18:45:00Z",
    updatedAt: "2025-09-03T18:45:00Z"
  },
  {
    id: "3",
    slug: "garbage-collection-delay-003",
    title: "Garbage Collection Delay",
    description: "Garbage has not been collected for the past week, leading to hygiene issues",
    status: "COMPLETED",
    issueType: { name: "Garbage Collection", nameHindi: "कचरा संग्रह" },
    ward: { name: "Bariatu" },
    latitude: 23.3293,
    longitude: 85.3230,
    imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
    upvotes: 45,
    comments: 15,
    views: 234,
    isAnonymous: true,
    createdAt: "2025-08-28T12:15:00Z",
    updatedAt: "2025-09-02T09:30:00Z"
  },
  {
    id: "4",
    slug: "water-supply-issue-004",
    title: "Irregular Water Supply",
    description: "Water supply is inconsistent and low pressure during peak hours",
    status: "UNDER_REVIEW",
    issueType: { name: "Water Supply", nameHindi: "पानी की आपूर्ति" },
    ward: { name: "Hindpiri" },
    latitude: 23.3520,
    longitude: 85.3030,
    imageUrl: null,
    upvotes: 18,
    comments: 6,
    views: 112,
    isAnonymous: false,
    createdAt: "2025-09-01T08:20:00Z",
    updatedAt: "2025-09-04T16:45:00Z"
  }
];

const MyReports = () => {
  const [reports, setReports] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");

  const getStatusConfig = (status) => {
    const configs = {
      PENDING: { 
        color: "bg-yellow-100 text-yellow-800 border-yellow-200", 
        icon: Clock, 
        label: "Pending" 
      },
      UNDER_REVIEW: { 
        color: "bg-blue-100 text-blue-800 border-blue-200", 
        icon: Eye, 
        label: "Under Review" 
      },
      IN_PROGRESS: { 
        color: "bg-purple-100 text-purple-800 border-purple-200", 
        icon: AlertTriangle, 
        label: "In Progress" 
      },
      COMPLETED: { 
        color: "bg-green-100 text-green-800 border-green-200", 
        icon: CheckCircle, 
        label: "Completed" 
      },
      REJECTED: { 
        color: "bg-red-100 text-red-800 border-red-200", 
        icon: XCircle, 
        label: "Rejected" 
      }
    };
    return configs[status] || configs.PENDING;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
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

  const filteredReports = reports
    .filter(report => 
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (statusFilter === "ALL" || report.status === statusFilter)
    )
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sortBy === "popular") {
        return b.upvotes - a.upvotes;
      }
      return 0;
    });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">My Reports</h1>
        <p className="text-slate-600">
          Track and manage all your submitted civic issue reports
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="REJECTED">Rejected</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="popular">Most Popular</option>
          </select>

          {/* Results Count */}
          <div className="flex items-center justify-center text-sm text-slate-600 bg-slate-50 rounded-lg px-4 py-2">
            {filteredReports.length} reports
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report) => {
          const statusConfig = getStatusConfig(report.status);
          const StatusIcon = statusConfig.icon;
          
          return (
            <div key={report.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {report.imageUrl ? (
                      <img 
                        src={report.imageUrl} 
                        alt={report.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <AlertTriangle className="text-gray-400" size={24} />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-800 mb-1 line-clamp-1">
                          {report.title}
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                          {report.description}
                        </p>
                      </div>
                      <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>

                    {/* Meta Information */}
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{report.ward.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{formatDate(report.createdAt)}</span>
                      </div>
                      <span className="text-slate-400">•</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                        {report.issueType.name}
                      </span>
                      {report.isAnonymous && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs">
                          Anonymous
                        </span>
                      )}
                    </div>

                    {/* Status and Stats */}
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${statusConfig.color}`}>
                        <StatusIcon size={14} />
                        <span className="text-sm font-medium">{statusConfig.label}</span>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <ArrowUp size={14} />
                          <span>{report.upvotes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle size={14} />
                          <span>{report.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} />
                          <span>{report.views}</span>
                        </div>
                        <span className="text-slate-400">•</span>
                        <span>Updated {formatTimeAgo(report.updatedAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border-t border-gray-100 px-6 py-3 bg-slate-50">
                <div className="flex items-center gap-3">
                  <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                    View Details
                  </button>
                  <button className="text-sm text-slate-600 hover:text-slate-700 font-medium">
                    Track Progress
                  </button>
                  <button className="text-sm text-slate-600 hover:text-slate-700 font-medium">
                    Share
                  </button>
                  {report.status === 'COMPLETED' && (
                    <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                      Rate Resolution
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
          <AlertTriangle className="mx-auto mb-4 text-gray-400" size={48} />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No reports found</h3>
          <p className="text-slate-600 mb-6">
            {searchTerm || statusFilter !== "ALL" 
              ? "Try adjusting your search or filters" 
              : "You haven't submitted any reports yet"}
          </p>
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
            Create New Report
          </button>
        </div>
      )}
    </div>
  );
};

export default MyReports;
