import React from 'react';
import { motion } from 'motion/react';
import { Shield, ChevronRight, Binary, ArrowDown, HelpCircle } from 'lucide-react';

interface HeroProps {
  imageSrc: string;
  onExploreVaults: () => void;
  onOpenWhitepaper: () => void;
}

export default function Hero({ imageSrc, onExploreVaults, onOpenWhitepaper }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-radial from-[#120e0a] to-[#0e0b08] py-8 sm:py-16 overflow-hidden">
      {/* Background cryptographic noise particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,128,0.03),transparent_60%)] pointer-events-none" />
      <div className="absolute top-10 left-10 text-[10px] font-mono text-[#c5a880]/5 select-none hidden md:block">
        BLOCK_HEIGHT: 847291 // HASH_RATE: 681.42 EH/S // SATS_SUPPLY: 19,712,410.21
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Authentic Luxury Copywriting & Commands */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            {/* Header Title with pristine custom serif casing */}
            <div className="space-y-3">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="block text-[10px] sm:text-xs tracking-[0.35em] font-serif text-[#c5a880] uppercase"
              >
                Maison Satoshi • Swiss Proof of Work
              </motion.span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.125] tracking-wide font-medium text-transparent bg-clip-text bg-gradient-to-br from-[#ecd5b1] via-[#c5a880] to-[#ecd5b1] select-none">
                THE ART OF <br className="hidden sm:inline" />
                SOVEREIGN WEALTH <br className="hidden sm:inline" />
                PRESERVATION
              </h2>
            </div>

            {/* Custom Mountain Logo Line Separator from Maison Helvétique */}
            <div className="flex items-center justify-center lg:justify-start space-x-4 opacity-75">
              <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#c5a880]/40" />
              <div className="flex flex-col items-center">
                {/* Gold peak crown line */}
                <svg
                  className="w-10 h-6 text-[#c5a880]/80"
                  viewBox="0 0 40 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                >
                  <path d="M12 18l5-8 4 6 5-10 6 12M4 18h32" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="28.5" cy="8.5" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#c5a880]/40" />
            </div>

            {/* Copywriting reflecting deep Swiss-Sovereign sound money philosophy */}
            <p className="font-sans text-xs sm:text-sm text-[#f7ede2]/75 leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
              From the raw therapeutic thermal power of cryptographic ASIC engines to our deep limestone vault bunkers embedded inside the Swiss Alps, every satoshi is forged with absolute thermodynamic precision, sovereign proof-of-work, and unyielding multi-generation durability.
            </p>

            {/* Premium action buttons identical to chocolate page triggers */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onExploreVaults}
                className="w-full sm:w-auto px-8 py-3.5 rounded text-xs tracking-[0.2em] font-serif font-bold text-[#0e0b08] bg-gradient-to-r from-[#e3cdad] to-[#c5a880] hover:brightness-110 shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                id="btn-discover-vaults"
              >
                <span>EXPLORE COLD FORGE</span>
                <ChevronRight className="w-4 h-4 stroke-[1.5]" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenWhitepaper}
                className="w-full sm:w-auto px-8 py-3.5 rounded text-xs tracking-[0.2em] font-serif font-medium text-[#c5a880] border border-[#c5a880]/40 hover:border-[#c5a880] hover:bg-[#c5a880]/5 transition-all duration-300 flex items-center justify-center space-x-2"
                id="btn-our-story"
              >
                <span>THE WHITE PAPER</span>
              </motion.button>
            </div>

            {/* Scroll indicators or brief micro telemetry */}
            <div className="pt-2 flex items-center justify-center lg:justify-start space-x-2 text-xs font-mono text-[#c5a880]/45">
              <Binary className="w-3.5 h-3.5 animate-pulse" />
              <span>DECIDED BY PHYSICS, SECURED BY CRYPTOGRAPHY</span>
            </div>
          </motion.div>

          {/* Right Column: Exquisite interactive physical Bitcoin display box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-center justify-center relative group"
          >
            {/* Ambient luxury back-glow lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#c5a880]/4 rounded-full blur-3xl pointer-events-none group-hover:bg-[#c5a880]/7 transition-all duration-700" />

            {/* The main picture container frame (exquisite gold leaf border work) */}
            <div className="relative p-2.5 sm:p-4 rounded-lg bg-[#14100c] border border-[#c5a880]/20 shadow-2xl overflow-hidden max-w-xl w-full">
              {/* Inner glowing edge highlights */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c5a880]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c5a880]/15 to-transparent" />

              <div className="relative overflow-hidden rounded-md border border-[#c5a880]/10 aspect-[16/11.5]">
                <img
                  src={imageSrc}
                  alt="Maison Satoshi Exquisite Alpine Vaulted Bitcoin Cold Storage Coins Box"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  referrerPolicy="no-referrer"
                />

                {/* Glass screen reflection look */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-white/5 pointer-events-none" />

                {/* Interactive Hotspots for Swiss custom vault explanation */}
                <div className="absolute inset-0">
                  {/* Hotspot 1: Alpine Gold Seal */}
                  <div className="absolute top-[28%] left-[45%] pointer-events-auto group">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#c5a880] border border-white/40 cursor-help shadow-lg flex items-center justify-center text-[8px] text-black font-serif">ⓘ</span>
                    </span>
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-1 w-44 bg-[#0e0b08]/95 border border-[#c5a880]/40 rounded p-2 text-[10px] text-[#f7ede2]/80 opacity-0 group-hover:opacity-100 uppercase font-serif tracking-wider transition-opacity duration-300 pointer-events-none shadow-2xl z-20">
                      <span className="text-[#c5a880] block font-bold mb-0.5 text-xs">GENESIS COIN PLATE</span>
                      Gold-plated bullion coin engraved with block 0 hash and cypherpunk treaty signature.
                    </div>
                  </div>

                  {/* Hotspot 2: Fortified Velvet Box */}
                  <div className="absolute bottom-[23%] right-[28%] pointer-events-auto group">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-600 border border-white/20 cursor-help shadow-lg flex items-center justify-center text-[8px] text-white font-bold">＋</span>
                    </span>
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-1 w-44 bg-[#0e0b08]/95 border border-[#c5a880]/40 rounded p-2 text-[10px] text-[#f7ede2]/80 opacity-0 group-hover:opacity-100 uppercase font-serif tracking-wider transition-opacity duration-300 pointer-events-none shadow-2xl z-20">
                      <span className="text-red-500 block font-bold mb-0.5 text-xs">SWISS SECURE VAULT</span>
                      Multi-signature deep cold seal. Requires offline private key shard validation at coordinates 46.5° N.
                    </div>
                  </div>
                </div>
              </div>

              {/* Sub-label for the portrait box matching the chocolatier plate */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-serif tracking-widest text-[#c5a880]">
                <span>MAISON SATOSHI COLD SYSTEM NO. 21</span>
                <span>PROOF-OF-WORK ENGRAVED</span>
              </div>
            </div>

            {/* Quick action pointer to features below */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-6 flex flex-col items-center text-[#c5a880]/50 hover:text-[#c5a880] transition-colors cursor-pointer text-[10px] uppercase font-serif tracking-[0.2em] select-none"
              onClick={onExploreVaults}
            >
              <span className="mb-1">ENTER CRYPTOGRAPHIC WORKSHOP</span>
              <ArrowDown className="w-3.5 h-3.5 stroke-[1.5]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
