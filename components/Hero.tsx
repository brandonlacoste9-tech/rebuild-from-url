"use client";

interface HeroProps {
  lang: 'EN' | 'FR';
  onStart: () => void;
}

export default function Hero({ lang, onStart }: HeroProps) {
  const copy = lang === 'EN' 
    ? { eyebrow: "Canada Patient Desk", h1: "The smile you’ve been putting off — done in Istanbul, guided from Canada.", sub: "Implants, zirconia crowns, dentures and smile design at Klinik No.1 in Şişli, Istanbul — quoted in Canadian dollars, confirmed in writing before you travel, with hotel and transfers included." }
    : { eyebrow: "Bureau des patients du Canada", h1: "Le sourire que vous remettez à plus tard — réalisé à Istanbul, accompagné depuis le Canada.", sub: "Implants, couronnes en zircone, prothèses et design de sourire à la Klinik No.1 à Şişli, Istanbul — devis en dollars canadiens, confirmé par écrit avant votre voyage, avec hôtel et transferts inclus." };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
      <div className="inline-block px-3 py-1 text-xs tracking-[2px] font-medium text-emerald-700 bg-emerald-50 rounded-full mb-6">{copy.eyebrow}</div>
      <h1 className="text-6xl md:text-7xl font-bold tracking-[-0.04em] text-zinc-950 leading-none mb-6">{copy.h1}</h1>
      <p className="text-xl text-zinc-600 mb-10 max-w-2xl mx-auto">{copy.sub}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={onStart} className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-medium text-lg hover:bg-emerald-700 transition-colors">Start my free assessment →</button>
        <a href="#included" className="px-8 py-4 border border-zinc-300 text-zinc-950 rounded-xl font-medium text-lg hover:bg-zinc-50 transition-colors">See what’s included</a>
      </div>
      <div className="mt-4 text-xs text-zinc-500">About two minutes • Every case reviewed personally by our Canada desk</div>
    </div>
  );
}
