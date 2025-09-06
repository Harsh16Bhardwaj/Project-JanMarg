"use client";
import React, { useState } from "react";
import { 
  Search, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  FileText,
  MapPin,
  Calendar,
  User,
  MessageSquare,
  ArrowRight
} from "lucide-react";

// Mock tracking data
const mockTrackingData = {
  "RPT-2024-001": {
    id: "RPT-2024-001",
    title: "Large Pothole on Main Road",
    description: "Deep pothole causing traffic issues and vehicle damage near bus stop",
    currentStatus: "IN_PROGRESS",
    ward: "Ranchi Central",
    issueType: "Road Issues",
    createdAt: "2025-09-04T10:30:00Z",
    estimatedCompletion: "2025-09-15T00:00:00Z",
    assignedDepartment: "Public Works Department",
    priority: "High",
    history: [
      {
        id: "1",
        status: "PENDING",
        updateText: "Report submitted and logged in system",
        createdAt: "2025-09-04T10:30:00Z",
        updatedBy: "System"
      },
      {
        id: "2",
        status: "UNDER_REVIEW",
        updateText: "Report forwarded to Public Works Department for assessment",
        createdAt: "2025-09-04T14:20:00Z",
        updatedBy: "Admin Team"
      },
      {
        id: "3",
        status: "ASSIGNED",
        updateText: "Engineering team assigned to assess the site condition",
        createdAt: "2025-09-05T09:15:00Z",
        updatedBy: "PWD Manager"
      },
      {
        id: "4",
        status: "IN_PROGRESS",
        updateText: "Site assessment completed. Work order issued for pothole repair",
        createdAt: "2025-09-05T16:45:00Z",
        updatedBy: "Site Engineer"
      }
    ]
  },
  "RPT-2024-002": {
    id: "RPT-2024-002",
    title: "Street Light Not Working",
    description: "Multiple street lights are not functioning in the residential area",
    currentStatus: "COMPLETED",
    ward: "Kadma",
    issueType: "Street Lights",
    createdAt: "2025-09-03T18:45:00Z",
    completedAt: "2025-09-06T11:30:00Z",
    assignedDepartment: "Electrical Department",
    priority: "Medium",
    history: [
      {
        id: "1",
        status: "PENDING",
        updateText: "Report submitted for street light malfunction",
        createdAt: "2025-09-03T18:45:00Z",
        updatedBy: "System"
      },
      {
        id: "2",
        status: "UNDER_REVIEW",
        updateText: "Electrical team notified for inspection",
        createdAt: "2025-09-04T08:30:00Z",
        updatedBy: "Admin Team"
      },
      {
        id: "3",
        status: "IN_PROGRESS",
        updateText: "Electrician dispatched to replace faulty bulbs and check wiring",
        createdAt: "2025-09-05T10:20:00Z",
        updatedBy: "Electrical Supervisor"
      },
      {
        id: "4",
        status: "COMPLETED",
        updateText: "All street lights repaired and tested. Issue resolved successfully",
        createdAt: "2025-09-06T11:30:00Z",
        updatedBy: "Field Technician"
      }
    ]
  }
};

const TrackingSystem = () => {
  const [trackingId, setTrackingId] = useState("");
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = () => {
    if (!trackingId.trim()) {
      setError("Please enter a valid tracking ID");
      return;
    }

    setLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      const data = mockTrackingData[trackingId.toUpperCase()];
      if (data) {
        setTrackingData(data);
        setError("");
      } else {
        setError("No report found with this tracking ID. Please check and try again.");
        setTrackingData(null);
      }
      setLoading(false);
    }, 1000);
  };

  const getStatusConfig = (status) => {
    const configs = {
      PENDING: { 
        color: "bg-yellow-500", 
        textColor: "text-yellow-600",
        bgColor: "bg-yellow-50",
        label: "Pending",
        icon: Clock
      },
      UNDER_REVIEW: { 
        color: "bg-blue-500", 
        textColor: "text-blue-600",
        bgColor: "bg-blue-50",
        label: "Under Review",
        icon: Eye
      },
      ASSIGNED: { 
        color: "bg-purple-500", 
        textColor: "text-purple-600",
        bgColor: "bg-purple-50",
        label: "Assigned",
        icon: User
      },
      IN_PROGRESS: { 
        color: "bg-orange-500", 
        textColor: "text-orange-600",
        bgColor: "bg-orange-50",
        label: "In Progress",
        icon: AlertTriangle
      },
      COMPLETED: { 
        color: "bg-green-500", 
        textColor: "text-green-600",
        bgColor: "bg-green-50",
        label: "Completed",
        icon: CheckCircle
      },
      REJECTED: { 
        color: "bg-red-500", 
        textColor: "text-red-600",
        bgColor: "bg-red-50",
        label: "Rejected",
        icon: AlertTriangle
      }
    };
    return configs[status] || configs.PENDING;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority) => {
    const colors = {
      "High": "bg-red-100 text-red-800",
      "Medium": "bg-yellow-100 text-yellow-800",
      "Low": "bg-green-100 text-green-800"
    };
    return colors[priority] || colors.Medium;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Track Your Report</h1>
        <p className="text-slate-600">
          Enter your report ID to track the progress and status of your civic issue report
        </p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Enter Report ID (e.g., RPT-2024-001)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors text-lg"
              onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
            />
          </div>
          <button
            onClick={handleTrack}
            disabled={loading}
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 transition-colors"
          >
            {loading ? "Tracking..." : "Track"}
          </button>
        </div>

        {/* Sample IDs */}
        <div className="mt-4 text-sm text-slate-600">
          <span className="font-medium">Sample IDs to try: </span>
          <button 
            onClick={() => setTrackingId("RPT-2024-001")}
            className="text-emerald-600 hover:text-emerald-700 underline mx-2"
          >
            RPT-2024-001
          </button>
          <button 
            onClick={() => setTrackingId("RPT-2024-002")}
            className="text-emerald-600 hover:text-emerald-700 underline mx-2"
          >
            RPT-2024-002
          </button>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Tracking Results */}
      {trackingData && (
        <div className="space-y-6">
          {/* Report Summary */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-slate-800">{trackingData.title}</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(trackingData.priority)}`}>
                    {trackingData.priority} Priority
                  </span>
                </div>
                <p className="text-slate-600 mb-4">{trackingData.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FileText className="text-slate-400" size={16} />
                    <span className="text-slate-600">ID: {trackingData.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="text-slate-400" size={16} />
                    <span className="text-slate-600">{trackingData.ward}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="text-slate-400" size={16} />
                    <span className="text-slate-600">{formatDate(trackingData.createdAt)}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${getStatusConfig(trackingData.currentStatus).bgColor}`}>
                  <div className={`w-3 h-3 rounded-full ${getStatusConfig(trackingData.currentStatus).color}`}></div>
                  <span className={`font-medium ${getStatusConfig(trackingData.currentStatus).textColor}`}>
                    {getStatusConfig(trackingData.currentStatus).label}
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <span className="text-sm text-slate-500">Assigned Department:</span>
                <p className="font-medium text-slate-800">{trackingData.assignedDepartment}</p>
              </div>
              {trackingData.estimatedCompletion && (
                <div>
                  <span className="text-sm text-slate-500">Estimated Completion:</span>
                  <p className="font-medium text-slate-800">{formatDate(trackingData.estimatedCompletion)}</p>
                </div>
              )}
              {trackingData.completedAt && (
                <div>
                  <span className="text-sm text-slate-500">Completed On:</span>
                  <p className="font-medium text-green-800">{formatDate(trackingData.completedAt)}</p>
                </div>
              )}
            </div>
          </div>

          {/* Progress Timeline */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Progress Timeline</h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              
              {trackingData.history.map((update, index) => {
                const statusConfig = getStatusConfig(update.status);
                const StatusIcon = statusConfig.icon;
                const isLast = index === trackingData.history.length - 1;
                const isActive = update.status === trackingData.currentStatus;
                
                return (
                  <div key={update.id} className="relative flex items-start gap-4 pb-8">
                    {/* Timeline Dot */}
                    <div className={`relative z-10 w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center ${statusConfig.color}`}>
                      <StatusIcon className="text-white" size={20} />
                    </div>
                    
                    {/* Content */}
                    <div className={`flex-1 ${isActive ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50'} rounded-lg p-4`}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`font-semibold ${isActive ? 'text-emerald-800' : 'text-slate-800'}`}>
                          {statusConfig.label}
                        </h4>
                        <span className="text-sm text-slate-500">{formatDate(update.createdAt)}</span>
                      </div>
                      
                      <p className={`text-sm mb-2 ${isActive ? 'text-emerald-700' : 'text-slate-600'}`}>
                        {update.updateText}
                      </p>
                      
                      <div className={`flex items-center gap-2 text-xs ${isActive ? 'text-emerald-600' : 'text-slate-500'}`}>
                        <User size={12} />
                        <span>Updated by {update.updatedBy}</span>
                      </div>
                      
                      {isActive && (
                        <div className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-600">
                          <ArrowRight size={14} />
                          <span>Current Status</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                <MessageSquare size={16} />
                Add Comment
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Eye size={16} />
                View Full Details
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors">
                <FileText size={16} />
                Download Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackingSystem;
