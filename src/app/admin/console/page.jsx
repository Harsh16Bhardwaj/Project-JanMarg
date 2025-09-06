"use client";
import React, { useState } from "react";
import { 
  BarChart3, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin,
  Settings,
  LogOut,
  Bell,
  Search,
  Filter
} from "lucide-react";

const AdminConsole = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data
  const stats = [
    { label: "Total Issues", value: "1,247", icon: AlertTriangle, color: "text-orange-600 bg-orange-100" },
    { label: "Resolved", value: "892", icon: CheckCircle, color: "text-green-600 bg-green-100" },
    { label: "Pending", value: "355", icon: Clock, color: "text-yellow-600 bg-yellow-100" },
    { label: "Active Users", value: "8,432", icon: Users, color: "text-blue-600 bg-blue-100" },
  ];

  const recentIssues = [
    { id: 1, title: "Pothole on Main Road", location: "Ranchi Central", status: "pending", time: "2 hours ago" },
    { id: 2, title: "Street Light Not Working", location: "Kadma", status: "in-progress", time: "4 hours ago" },
    { id: 3, title: "Garbage Collection Issue", location: "Bariatu", status: "resolved", time: "6 hours ago" },
    { id: 4, title: "Water Logging", location: "Hindpiri", status: "pending", time: "8 hours ago" },
    { id: 5, title: "Road Construction Delay", location: "Doranda", status: "in-progress", time: "12 hours ago" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "resolved": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center text-white font-bold">
                JM
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">JanMarg Admin Console</h1>
                <p className="text-sm text-slate-600">Jharkhand Civic Issue Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
                <Bell size={20} />
              </button>
              <button className="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
                <Settings size={20} />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut size={16} />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex gap-1 bg-white p-1 rounded-xl border border-gray-200 w-fit">
            {[
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "issues", label: "Issues", icon: AlertTriangle },
              { id: "users", label: "Users", icon: Users },
              { id: "analytics", label: "Analytics", icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-emerald-600 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Content */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Issues */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-800">Recent Issues</h3>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
                      <Search size={16} />
                      Search
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
                      <Filter size={16} />
                      Filter
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentIssues.map((issue) => (
                    <div key={issue.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                        <div>
                          <h4 className="font-medium text-slate-800">{issue.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin size={14} className="text-slate-400" />
                            <span className="text-sm text-slate-600">{issue.location}</span>
                            <span className="text-sm text-slate-400">•</span>
                            <span className="text-sm text-slate-400">{issue.time}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                        {issue.status.replace("-", " ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-slate-800 mb-4">Quick Actions</h4>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 bg-emerald-50 hover:bg-emerald-100 rounded-lg text-emerald-700 font-medium transition-colors">
                    Create New Issue
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-700 font-medium transition-colors">
                    Generate Report
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg text-purple-700 font-medium transition-colors">
                    Send Notification
                  </button>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-slate-800 mb-4">System Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">API Status</span>
                    <span className="flex items-center gap-2 text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Database</span>
                    <span className="flex items-center gap-2 text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      Connected
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Mobile App</span>
                    <span className="flex items-center gap-2 text-green-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      Online
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-slate-800 mb-4">Today's Summary</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">New Issues</span>
                    <span className="font-medium text-slate-800">23</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Resolved</span>
                    <span className="font-medium text-green-600">18</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">In Progress</span>
                    <span className="font-medium text-blue-600">12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs content placeholder */}
        {activeTab !== "dashboard" && (
          <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
            </h3>
            <p className="text-slate-600">This section is under development.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminConsole;
