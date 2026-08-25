import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { contact } from "@/lib/constants";
export default function Footer() {
  return (
    <footer className="bg-[#102039] py-14 text-white">
      <div className="container grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-lg font-extrabold">
              +
            </span>
            <span className="font-[Manrope] text-lg font-extrabold">
              Ragini<span className="text-teal-400">.</span>
            </span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">
            Clarity for your health, delivered with care. Trusted diagnostics
            for every stage of life.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              aria-label="Instagram"
              href="#"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-300"
            >
              <Instagram size={16} />
            </a>
            <a
              aria-label="Facebook"
              href="#"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-300"
            >
              <Facebook size={16} />
            </a>
            <a
              aria-label="LinkedIn"
              href="#"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-300"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold">Explore</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-400">
            <a className="block hover:text-white" href="#about">
              About us
            </a>
            <a className="block hover:text-white" href="#services">
              Our services
            </a>
            <a className="block hover:text-white" href="#packages">
              Health packages
            </a>
            <a className="block hover:text-white" href="#contact">
              Contact
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold">Popular tests</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-400">
            <div>Complete Blood Count</div>
            <div>Thyroid Profile</div>
            <div>Vitamin D</div>
            <div>Full Body Checkup</div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold">Find us</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-400">
            <div className="flex gap-3">
              <MapPin size={16} className="shrink-0 text-teal-400" />
              {contact.address}
            </div>
            <div className="flex gap-3">
              <Phone size={16} className="text-teal-400" />
              {contact.phone}
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-12 border-t border-white/10 pt-6 text-xs text-slate-500">
        © 2026 Ragini Diagnostics. All rights reserved.
      </div>
    </footer>
  );
}
