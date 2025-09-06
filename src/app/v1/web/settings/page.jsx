'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Settings as SettingsIcon,
  Bell,
  Palette,
  Globe,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
  Building,
  Shield,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { api } from '@/utils/api';

export default function SettingsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/v1/login');
    }
  }, [user, authLoading, router]);

  // Fetch user information from our API
  const fetchUserInfo = async () => {
    try {
      setError(null);
      const response = await api.get('/userinfo');
      setUserInfo(response.user);
    } catch (err) {
      console.error('Error fetching user info:', err);
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    if (user && !authLoading) {
      fetchUserInfo();
    }
  }, [user, authLoading]);

  // Refresh handler
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchUserInfo();
  };

  // Loading state
  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading your settings...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error Loading Settings</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No user information available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                userInfo.role === 'admin' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                <User className={`w-8 h-8 ${
                  userInfo.role === 'admin' ? 'text-blue-600' : 'text-green-600'
                }`} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{userInfo.name}</h1>
                <p className="text-gray-600 capitalize">{userInfo.role}</p>
                <p className="text-sm text-gray-500">{userInfo.email}</p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                userInfo.role === 'admin' 
                  ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              } ${refreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Profile Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-800">{userInfo.email}</p>
                  </div>
                </div>
                {userInfo.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-800">{userInfo.phone}</p>
                    </div>
                  </div>
                )}
                {userInfo.address && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="text-gray-800">{userInfo.address}</p>
                    </div>
                  </div>
                )}
                {userInfo.department && (
                  <div className="flex items-center space-x-3">
                    <Building className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Department</p>
                      <p className="text-gray-800">{userInfo.department}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="text-gray-800">
                      {new Date(userInfo.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Last Login</p>
                    <p className="text-gray-800">
                      {new Date(userInfo.lastLogin).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Statistics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {userInfo.role === 'citizen' ? (
                  <>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{userInfo.stats.totalReports}</p>
                      <p className="text-sm text-gray-600">Total Reports</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{userInfo.stats.resolvedReports}</p>
                      <p className="text-sm text-gray-600">Resolved</p>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">{userInfo.stats.pendingReports}</p>
                      <p className="text-sm text-gray-600">Pending</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{userInfo.stats.managedReports}</p>
                      <p className="text-sm text-gray-600">Managed Reports</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{userInfo.stats.resolvedCases}</p>
                      <p className="text-sm text-gray-600">Resolved Cases</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">{userInfo.stats.averageResponseTime}</p>
                      <p className="text-sm text-gray-600">Avg Response</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Preferences & Settings */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <SettingsIcon className="w-5 h-5 mr-2" />
                Preferences
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">Notifications</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    userInfo.preferences.notifications ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    {userInfo.preferences.notifications && (
                      <CheckCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Palette className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">Theme</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    userInfo.preferences.theme === 'blue' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {userInfo.preferences.theme}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Globe className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">Language</span>
                  </div>
                  <span className="text-gray-600 uppercase">{userInfo.preferences.language}</span>
                </div>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Account Status
              </h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    userInfo.isActive ? 'bg-green-500' : 'bg-red-500'
                  }`}></div>
                  <span className="text-gray-700">
                    {userInfo.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  Role: <span className="capitalize font-medium">{userInfo.role}</span>
                </div>
                {userInfo.permissions && userInfo.permissions.length > 0 && (
                  <div className="text-sm text-gray-500">
                    Permissions: {userInfo.permissions.join(', ')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}