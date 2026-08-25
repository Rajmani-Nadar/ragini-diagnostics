import { Phone, CalendarCheck, MessageCircle } from "lucide-react";
export default function BookingBar() {
  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 hidden w-44 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-xl lg:block">
        <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
          Need a test?
        </div>
        <p className="mt-1 text-sm font-bold text-slate-800">
          Book in two minutes.
        </p>
        <a
          href="#appointment"
          className="mt-3 flex items-center justify-center gap-2 rounded-full bg-blue-600 py-2.5 text-xs font-bold text-white"
        >
          Book test <CalendarCheck size={14} />
        </a>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden">
        <a
          href="#appointment"
          className="flex flex-col items-center gap-1 py-1 text-[10px] font-bold text-blue-600"
        >
          <CalendarCheck size={18} />
          Book appointment
        </a>
        <a
          href="https://wa.me/918001234567"
          className="flex flex-col items-center gap-1 py-1 text-[10px] font-bold text-emerald-600"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
        <a
          href="tel:+918001234567"
          className="flex flex-col items-center gap-1 py-1 text-[10px] font-bold text-slate-700"
        >
          <Phone size={18} />
          Call now
        </a>
      </div>
    </>
  );
}
