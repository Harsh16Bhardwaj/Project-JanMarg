"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  FileText, 
  ClipboardList, 
  Bell, 
  Settings, 
  MapPin,
  Clock,
  Users
} from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Feed", href: "/web/feed", icon: Home },
    { name: "Application", href: "/web/application", icon: FileText },
    { name: "My Reports", href: "/web/myreports", icon: ClipboardList },
    { name: "Notifications", href: "/web/notifications", icon: Bell },
    { name: "Settings", href: "/web/settings", icon: Settings },
  ];

  const nearbyZones = [
    { name: "Ranchi Central", slug: "ranchi-central", memberCount: "2.4k" },
    { name: "Kadma", slug: "kadma", memberCount: "1.8k" },
    { name: "Bariatu", slug: "bariatu", memberCount: "3.1k" },
    { name: "Hindpiri", slug: "hindpiri", memberCount: "1.2k" },
    { name: "Doranda", slug: "doranda", memberCount: "2.7k" },
  ];

  const recentZones = [
    { name: "Kanke", slug: "kanke", lastVisited: "2h ago" },
    { name: "Harmu", slug: "harmu", lastVisited: "1d ago" },
  ];

  const isActive = (href) => pathname === href;

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-sm overflow-y-auto z-40">
      {/* Branding */}
      <div className="p-4 border-b border-gray-100">
        <Link href="/web" className="flex items-center gap-3 group">
          <div className="relative">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-lg shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
              JM
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800 group-hover:text-emerald-700 transition-colors duration-200">
            JanMarg
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-1 ${
                active
                  ? "bg-emerald-600 text-white shadow-md"
                  : "text-slate-700 hover:bg-slate-100 hover:text-emerald-700"
              }`}
            >
              <IconComponent size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Nearby Zones */}
      <div className="px-4 py-3 border-t border-gray-100 mt-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Nearby Zones
        </h3>
        <div className="space-y-1">
          {nearbyZones.map((zone) => (
            <Link
              key={zone.slug}
              href={`/web/zone/${zone.slug}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {zone.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate group-hover:text-emerald-700 transition-colors">
                  {zone.name}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Users size={12} />
                  {zone.memberCount} members
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recently Visited */}
      <div className="px-4 py-3 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Recently Visited
        </h3>
        <div className="space-y-1">
          {recentZones.map((zone) => (
            <Link
              key={zone.slug}
              href={`/web/zone/${zone.slug}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {zone.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate group-hover:text-emerald-700 transition-colors">
                  {zone.name}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock size={12} />
                  {zone.lastVisited}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Padding */}
      <div className="h-20"></div>
    </div>
  );
};

export default Sidebar;
