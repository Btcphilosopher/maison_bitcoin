import React from 'react';
import { motion } from 'motion/react';
import { X, BookOpen, Quote, ShieldAlert } from 'lucide-react';

interface WhitepaperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhitepaperModal({ isOpen, onClose }: WhitepaperModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      {/* Background closer click area */}
      <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative max-w-2xl w-full bg-[#14100c] border border-[#c5a880]/30 rounded-lg shadow-2xl p-6 sm:p-8 overflow-hidden z-10"
      >
        {/* Parchment aesthetic ambient highlights */}
        <div className="absolute inset-0 bg-radial from-[#c5a880]/3 to-transparent pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#c5a880]/20 pb-4 mb-6">
          <div className="flex items-center space-x-2.5 text-[#c5a880]">
            <BookOpen className="w-5 h-5" />
            <h3 className="font-serif text-sm tracking-[0.25em] uppercase font-bold">SACRED MONETARY TEXT</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#c5a880]/60 hover:text-[#f7ede2] transition-colors p-1 rounded-full hover:bg-white/5"
            aria-label="Close Whitepaper"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Parchment content container */}
        <div className="max-h-[60vh] overflow-y-auto pr-3 space-y-6 text-[#f7ede2]/90 leading-relaxed font-serif text-xs sm:text-sm selection:bg-[#c5a880]/30 scrollbar-thin">
          <div className="text-center space-y-2 pb-4 border-b border-[#c5a880]/15 select-none">
            <h4 className="text-xl tracking-widest font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ecd5b1] to-[#c5a880]">
              Bitcoin: A Peer-to-Peer Electronic Cash System
            </h4>
            <p className="text-xs font-mono text-[#c5a880]">Satoshi Nakamoto | satoshi@gmx.com | www.bitcoin.org</p>
          </div>

          <div className="space-y-4">
            <div className="flex space-x-2 text-[#c5a880] mb-2 font-mono text-[10px] tracking-widest uppercase">
              <Quote className="w-4 h-4 flex-shrink-0" />
              <span>Abstract Summary</span>
            </div>
            <p className="indent-4 italic text-[#f7ede2]/80 font-light leading-relaxed">
              "A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution. Digital signatures provide part of the solution, but the main benefits are lost if a trusted third party is still required to prevent double-spending..."
            </p>
            <p className="indent-4 text-[#f7ede2]/80 font-light leading-relaxed">
              We propose a solution to the double-spending problem using a peer-to-peer network. The network timestamps transactions by hashing them into an ongoing chain of hash-based proof-of-work, forming a record that cannot be changed without redoing the proof-of-work.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#c5a880]/10 font-sans">
            <h5 className="font-serif text-[#c5a880] text-xs uppercase tracking-widest font-bold">THE DECREE OF DECISION</h5>
            <p className="text-xs text-[#f7ede2]/70 font-light">
              Bitcoin's true genius lies in replacing political institutions with thermal physics. No committee can declare a block valid without spending the physical work (joules) required to compute the SHA-256 block hash. In this paradigm, energy and light represent absolute, untampered truth.
            </p>
          </div>

          <div className="p-3.5 bg-red-950/20 border border-red-500/20 rounded flex items-start space-x-3 text-red-400 font-sans text-xs">
            <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider block mb-0.5">WARNING REGARDING ALTERNATIVE PROTOCOLS</span>
              Alternative Web 3.0 ecosystems often re-introduce the exact trusted third parties Bitcoin was engineered to eliminate. Proof-of-Stake is merely political credit dressed in cryptographic software. Proof-of-Work represents the only absolute anchor to baseline physical reality.
            </div>
          </div>
        </div>

        {/* Footer info lockup */}
        <div className="mt-6 pt-4 border-t border-[#c5a880]/20 text-[10px] font-mono text-[#c5a880]/50 flex justify-between select-none">
          <span>ORIGINAL PUBLISHED: OCT 31, 2008</span>
          <span>SYSTEM IMMUTABILITY: 100% SECURE</span>
        </div>
      </motion.div>
    </div>
  );
}
