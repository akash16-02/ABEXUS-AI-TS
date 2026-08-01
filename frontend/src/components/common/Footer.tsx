import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-4">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold">
              ABEXUS
              <span className="text-cyan-400"> AI</span>
            </h2>

            <p className="mt-4 text-gray-400">
              AI Powered Data Analytics Platform for modern businesses.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Product</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="cursor-pointer transition hover:text-cyan-400">
                Features
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Pricing
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Analytics
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Dashboard
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Company</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="cursor-pointer transition hover:text-cyan-400">
                About
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Careers
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Contact
              </li>
              <li className="cursor-pointer transition hover:text-cyan-400">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Contact</h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>support@abexus.ai</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Chennai, India</span>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-gray-500">
          © 2026 ABEXUS AI. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}