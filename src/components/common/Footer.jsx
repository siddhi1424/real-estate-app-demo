import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#11221d] text-gray-300 ">
      {/* TOP SOFT BORDER */}
      <div className="h-[1px] bg-white/10"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">
        {/* BRAND / ABOUT */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">
            Danies Realty
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            We help you discover premium properties with confidence. Trusted
            advisors, verified listings, and seamless experiences designed for
            modern living.
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Get In Touch
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-green-400" />
              contact@urbannest.com
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} className="text-green-400" />
              +91 98765 43210
            </li>

            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-green-400" />
              Navi Mumbai, Maharashtra
            </li>
          </ul>
        </div>

        {/* LINKS / SOCIAL */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>

          <div className="flex gap-4">
            <a
              href="#"
              className="px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-green-500 hover:text-black transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-green-500 hover:text-black transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} UrbanNest Realty. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
