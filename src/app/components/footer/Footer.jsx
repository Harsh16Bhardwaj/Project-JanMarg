import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative w-full bg-slate-50/50 border-t border-gray-100 mt-20">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-blue-50/20"></div>
      
      <div className="max-w-6xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                JM
              </div>
              <h2 className="font-bold text-2xl text-slate-800">JanMarg</h2>
            </div>
            <p className="text-lg font-semibold text-emerald-700 mb-3">
              Awaaz Aapki, Action Sarkar Ka
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Made with <span className="font-semibold text-emerald-700">dedication</span> in
              Jharkhand to make our cities cleaner, greener, and better.
            </p>
            <p className="text-sm text-slate-500 italic">
              Sadak, Safai, Suraksha – Sabka Saath, Sabki Awaaz.
            </p>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-lg mb-4 text-slate-800">
                Offerings
              </h4>
              <ul className="space-y-3">
                {["Mobile App", "Website", "Admin Dashboard"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-600 hover:text-emerald-700 transition-colors duration-200 font-medium relative group block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4 text-slate-800">
                Product
              </h4>
              <ul className="space-y-3">
                {["About Us", "FAQs", "Contact Team"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-600 hover:text-emerald-700 transition-colors duration-200 font-medium relative group block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4 text-slate-800">
                Legal
              </h4>
              <ul className="space-y-3">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Accessibility Statement",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-600 hover:text-emerald-700 transition-colors duration-200 font-medium relative group block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media Column */}
          <div className="lg:col-span-1 flex flex-col items-start lg:items-end">
            <h4 className="font-semibold text-lg mb-4 text-slate-800">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {[
                {
                  href: "https://twitter.com",
                  icon: <Twitter size={20} />,
                  label: "Twitter",
                },
                {
                  href: "https://www.linkedin.com",
                  icon: <Linkedin size={20} />,
                  label: "LinkedIn",
                },
                {
                  href: "https://github.com",
                  icon: <Github size={20} />,
                  label: "GitHub",
                },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-slate-600 mb-2 font-medium">
            Powered by community voices, enabled by technology.
          </p>
          <p className="text-sm text-slate-500">
            &copy; 2025 JanMarg. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
