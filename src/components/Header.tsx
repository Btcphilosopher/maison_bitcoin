import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Shield, Wallet, Cpu, Menu, X, Coins, BookOpen, Layers } from 'lucide-react';
import { Language, WalletState } from '../types';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  wallet: WalletState;
  onConnectWallet: () => void;
  onNavigateSection: (section: string) => void;
  activeSection: string;
}

export default function Header({
  currentLang,
  onLangChange,
  wallet,
  onConnectWallet,
  onNavigateSection,
  activeSection,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: 'EN', label: 'English' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'FR', label: 'Français' },
    { code: 'ZH', label: '中文' },
  ];

  const menuItemsLeft = [
    { id: 'vaults', label: 'VAULTS', icon: Shield },
    { id: 'genesis', label: 'GENESIS', icon: BookOpen },
    { id: 'proof-of-work', label: 'PROOF-OF-WORK', icon: Cpu },
  ];

  const menuItemsRight = [
    { id: 'nodes', label: 'NODES', icon: Layers },
    { id: 'forge', label: 'THE FORGE', icon: Coins },
  ];

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  return (
    <header className="relative w-full border-b border-[#c5a880]/15 bg-[#0e0b08]/90 backdrop-blur-md z-50">
      {/* Swiss Flag Ribbon Indicator at the absolute top-center of header */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-red-600 rounded-b flex items-center justify-center opacity-90 shadow-lg border-b border-white/20">
        <span className="text-white text-[10px] font-bold tracking-tight">＋</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Left Side: Language & Left Nav Items (Desktop) */}
        <div className="hidden lg:flex items-center space-x-8 w-1/3">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center space-x-1 text-[#c5a880]/80 hover:text-[#f7ede2] transition-colors text-xs font-serif tracking-[0.15em]"
              id="lang-selector-btn"
            >
              <span>{currentLang}</span>
              <span className="text-[9px] opacity-75">▼</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-32 bg-[#120e0a] border border-[#c5a880]/20 rounded-md shadow-2xl py-1 z-50 text-xs font-serif"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLangChange(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-[#c5a880]/10 tracking-widest ${
                        currentLang === lang.code ? 'text-[#c5a880] font-bold' : 'text-[#f7ede2]/70'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Left Menu Selection */}
          <nav className="flex space-x-6">
            {menuItemsLeft.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigateSection(item.id)}
                className={`text-xs tracking-[0.2em] font-serif transition-all duration-300 relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? 'text-[#c5a880] font-medium'
                    : 'text-[#f7ede2]/60 hover:text-[#f7ede2]'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeHeaderIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c5a880]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Center Logo branding (Desktop & Mobile) */}
        <div className="flex flex-col items-center justify-center text-center py-1 sm:py-0 select-none z-10">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            onClick={() => onNavigateSection('hero')}
            className="cursor-pointer group flex flex-col items-center"
          >
            {/* Mountain + Bitcoin icon symbol */}
            <svg
              className="w-8 h-8 text-[#c5a880] mb-1 group-hover:text-[#ecd5b1] transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2L2 22h20L12 2z" strokeLinejoin="round" />
              <path d="M12 6l-6 12M12 6l6 12" />
              <circle cx="12" cy="13" r="3" strokeWidth="1.2" />
              <path d="M11.5 11.5h1.5M11.5 13h2M11.5 14.5h1.5M12 10.5v1M13 10.5v1M12 14.5v1M13 14.5v1" />
            </svg>
            <h1 className="font-serif text-sm sm:text-base md:text-lg tracking-[0.3em] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ecd5b1] via-[#c5a880] to-[#ecd5b1] uppercase">
              Maison Satoshi
            </h1>
            <p className="font-serif text-[7.5px] sm:text-[9px] tracking-[0.4em] text-[#c5a880]/70 mt-0.5">
              SWISS DEFIANCE & PERFECT SCARCITY
            </p>
          </motion.div>
        </div>

        {/* Right Side: Right Nav Items & Wallet (Desktop) */}
        <div className="hidden lg:flex items-center justify-end space-x-8 w-1/3">
          <nav className="flex space-x-6">
            {menuItemsRight.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigateSection(item.id)}
                className={`text-xs tracking-[0.2em] font-serif transition-all duration-300 relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? 'text-[#c5a880] font-medium'
                    : 'text-[#f7ede2]/60 hover:text-[#f7ede2]'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeHeaderIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c5a880]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Interactive Web3 Connection Premium Pill */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onConnectWallet}
            className={`flex items-center space-x-2 px-4 py-2 rounded border transition-all duration-300 text-xs tracking-wider font-serif ${
              wallet.connected
                ? 'bg-[#c5a880]/10 border-[#c5a880]/40 text-[#f7ede2] hover:bg-[#c5a880]/20'
                : 'bg-gradient-to-r from-[#e3cdad] to-[#c5a880] text-[#0e0b08] border-transparent font-semibold shadow-lg hover:brightness-110'
            }`}
            id="header-connect-wallet-btn"
          >
            {wallet.connected ? (
              <>
                <Shield className="w-3.5 h-3.5 text-[#c5a880] animate-pulse" />
                <span className="font-mono text-xs">{formatAddress(wallet.address)}</span>
                <span className="text-[10px] text-[#c5a880] font-bold">●</span>
              </>
            ) : (
              <>
                <Wallet className="w-3.5 h-3.5" />
                <span>CONNECT VAULT</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Mobile Hamburger toggle */}
        <div className="flex lg:hidden items-center space-x-4">
          <button
            onClick={onConnectWallet}
            className={`p-1.5 rounded border text-[10px] tracking-wide font-mono ${
              wallet.connected
                ? 'border-[#c5a880]/40 bg-[#c5a880]/10 text-[#ecd5b1]'
                : 'border-[#c5a880]/60 text-[#c5a880]'
            }`}
          >
            {wallet.connected ? 'VAULT ACTIVE' : 'CONNECT'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#c5a880]/80 hover:text-[#f7ede2] p-1 focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden w-full border-t border-[#c5a880]/10 bg-[#0e0b08]/98 overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4 font-serif">
              {/* Language selection */}
              <div className="flex justify-around items-center py-2 border-b border-[#c5a880]/10 text-xs">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onLangChange(lang.code);
                    }}
                    className={`px-3 py-1 rounded tracking-widest ${
                      currentLang === lang.code ? 'text-[#c5a880] bg-[#c5a880]/10 font-bold' : 'text-[#f7ede2]/50'
                    }`}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>

              {/* Navigation Items list */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[...menuItemsLeft, ...menuItemsRight].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigateSection(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex flex-col items-center p-3 rounded border text-xs tracking-widest ${
                        activeSection === item.id
                          ? 'border-[#c5a880] bg-[#c5a880]/5 text-[#c5a880]'
                          : 'border-[#c5a880]/10 text-[#f7ede2]/75 hover:border-[#c5a880]/30'
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-2 text-[#c5a880]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Wallet Info inside drawer */}
              <div className="pt-4">
                <button
                  onClick={() => {
                    onConnectWallet();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center flex items-center justify-center space-x-2 py-3 rounded gold-button-gradient text-[#0e0b08] font-bold tracking-widest text-xs"
                >
                  <Wallet className="w-4 h-4" />
                  <span>{wallet.connected ? 'DISCONNECT VAULT' : 'CONNECT WALLET'}</span>
                </button>
                {wallet.connected && (
                  <p className="text-center font-mono text-[10px] text-[#c5a880]/60 mt-2">
                    Active Derivation: {wallet.derivationPath}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
