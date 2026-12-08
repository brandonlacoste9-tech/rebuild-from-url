"use client";

interface NavbarProps {
  lang: 'EN' | 'FR';
  setLang: (lang: 'EN' | 'FR') => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="font-semibold tracking-tight text-xl">KLINIK No.1</div>
          <div className="text-xs text-zinc-500">klinikno1.ca</div>
        </div>
        <div className="flex items-center gap-8 text-sm">
          <button onClick={() => setLang('EN')} className={`font-medium ${lang === 'EN' ? 'text-zinc-950' : 'text-zinc-500 hover:text-zinc-700'}`}>EN</button>
          <button onClick={() => setLang('FR')} className={`font-medium ${lang === 'FR' ? 'text-zinc-950' : 'text-zinc-500 hover:text-zinc-700'}`}>FR</button>
          <a href="#assessment" className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">Free assessment</a>
        </div>
      </div>
    </nav>
  );
}
