import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Coins, Database, Server, Compass, CheckCircle } from 'lucide-react';
import { Language, WalletState, Transaction } from './types';

// Importing custom luxury pieces
import Header from './components/Header';
import Hero from './components/Hero';
import FooterFeatures from './components/FooterFeatures';
import NetworkLedger from './components/NetworkLedger';
import KeyForge from './components/KeyForge';
import TransactionsSigner from './components/TransactionsSigner';
import SatoshiTerminal from './components/SatoshiTerminal';
import WhitepaperModal from './components/WhitepaperModal';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('EN');
  const [isWhitepaperOpen, setIsWhitepaperOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeTab, setActiveTab] = useState<'LEDGER' | 'FORGE' | 'SIGNER' | 'TERMINAL'>('LEDGER');
  const [notification, setNotification] = useState<string | null>(null);

  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: 'bc1qswisscypherpunk9h8vk33v2n5wjs88vkycxms6v4ncfh8gp',
    balanceSats: 21000000, // 0.21 BTC starting balance
    balanceBtc: 0.21,
    derivationPath: "m/44'/0'/0'/0/0",
    blockHeight: 847294,
  });

  const [recentTx, setRecentTx] = useState<Transaction[]>([]);

  const dashboardRef = useRef<HTMLDivElement>(null);

  // Auto-connect simulation on first interaction after click or on button click
  const handleConnectWallet = () => {
    if (wallet.connected) {
      setWallet((prev) => ({ ...prev, connected: false }));
      showToast('Swiss Vault Connection Dormant');
    } else {
      showToast('Deriving Cryptographic Wallet Shards');
      setTimeout(() => {
        setWallet((prev) => ({ ...prev, connected: true }));
        showToast('Vault Connected: 0.21000000 BTC Synced');
      }, 1000);
    }
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleTxSent = (debitedSats: number) => {
    setWallet((prev) => {
      const nextSats = Math.max(0, prev.balanceSats - debitedSats);
      return {
        ...prev,
        balanceSats: nextSats,
        balanceBtc: parseFloat((nextSats / 1e8).toFixed(8)),
      };
    });
    showToast('Transaction Broadcasted to Swiss Mempool!');
  };

  const handleAddTx = (tx: Transaction) => {
    setRecentTx((prev) => [tx, ...prev]);

    // Simulate mining inclusion - in 8 seconds mark it confirmed
    setTimeout(() => {
      setRecentTx((prevList) =>
        prevList.map((item) =>
          item.id === tx.id
            ? { ...item, status: 'CONFIRMED', blockHeight: wallet.blockHeight + 1 }
            : item
        )
      );
      showToast(`Transaction ${tx.id} Confirmed by Alps Mining Node!`);
    }, 10000);
  };

  const scrollIntoDashboard = (tabName?: 'LEDGER' | 'FORGE' | 'SIGNER' | 'TERMINAL') => {
    if (tabName) {
      setActiveTab(tabName);
    }
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigateSection = (section: string) => {
    setActiveSection(section);
    if (section === 'vaults') {
      scrollIntoDashboard('LEDGER');
    } else if (section === 'genesis') {
      setIsWhitepaperOpen(true);
    } else if (section === 'proof-of-work') {
      scrollIntoDashboard('TERMINAL');
    } else if (section === 'nodes') {
      scrollIntoDashboard('LEDGER');
    } else if (section === 'forge') {
      scrollIntoDashboard('FORGE');
    } else if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Generated Image reference path from step 1
  const luxuryBoxImg = '/src/assets/images/luxury_btc_vault_1781511538465.jpg';

  const tabItems = [
    { id: 'LEDGER', label: 'NETWORK LEDGER', icon: Database },
    { id: 'FORGE', label: 'COLD KEY FORGE', icon: Server },
    { id: 'SIGNER', label: 'SOVEREIGN TRANSMITTER', icon: Coins },
    { id: 'TERMINAL', label: 'CYPHERPUNK CLI', icon: ShieldCheck },
  ] as const;

  return (
    <div id="home-view" className="min-h-screen bg-[#0e0b08] text-[#f7ede2] font-sans selection:bg-[#c5a880]/30 selection:text-white flex flex-col justify-between">
      
      {/* Exquisite Top Navigation Bar */}
      <Header
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        wallet={wallet}
        onConnectWallet={handleConnectWallet}
        onNavigateSection={handleNavigateSection}
        activeSection={activeSection}
      />

      {/* Main Luxury Hero Area mimicking chocolatier box */}
      <Hero
        imageSrc={luxuryBoxImg}
        onExploreVaults={() => scrollIntoDashboard('FORGE')}
        onOpenWhitepaper={() => setIsWhitepaperOpen(true)}
      />

      {/* Swiss Proof of Work Feature Ribbon Bar */}
      <FooterFeatures />

      {/* Interactive Cyberpunk Workshops Workshop (Dashboard fold) */}
      <div
        ref={dashboardRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20 w-full bg-radial from-[#120e0a] to-[#0e0b08]"
      >
        <div className="space-y-10">
          
          {/* Section heading matching classical typographic aesthetics */}
          <div className="text-center space-y-3">
            <span className="text-[10px] sm:text-xs tracking-[0.3em] font-serif text-[#c5a880] uppercase block">
              Sovereign Workshop Control Core
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl tracking-widest text-[#f7ede2] font-medium uppercase">
              THE HARD MONEY FORGE
            </h3>
            <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto" />
            <p className="text-xs text-[#f7ede2]/50 max-w-xl mx-auto font-sans leading-relaxed">
              Verify real-time block consensus height, forge high-entropy offline steel seed keys, compile cryptographic ECDSA transaction hashes, or execute cypherpunk protocols.
            </p>
          </div>

          {/* Golden tab controllers */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#c5a880]/10 pb-4">
            {tabItems.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-5 py-3 rounded text-xs tracking-[0.15em] font-serif transition-all duration-300 border ${
                    activeTab === tab.id
                      ? 'border-[#c5a880] bg-[#c5a880]/10 text-[#ecd5b1] font-semibold shadow-lg'
                      : 'border-transparent text-[#f7ede2]/40 hover:text-[#f7ede2]/80 hover:bg-[#c5a880]/5'
                  }`}
                  id={`tab-ctrl-${tab.id.toLowerCase()}`}
                >
                  <TabIcon className="w-4 h-4 text-[#c5a880]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Tab Body */}
          <div className="relative min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {activeTab === 'LEDGER' && <NetworkLedger />}
                {activeTab === 'FORGE' && <KeyForge />}
                {activeTab === 'SIGNER' && (
                  <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                    <TransactionsSigner
                      wallet={wallet}
                      onTxSent={handleTxSent}
                      recentTx={recentTx}
                      onAddTx={handleAddTx}
                    />
                  </div>
                )}
                {activeTab === 'TERMINAL' && <SatoshiTerminal />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Immutability disclaimer footer note */}
      <footer className="w-full border-t border-[#c5a880]/10 bg-[#0c0907] py-8 text-center text-[10px] font-mono text-[#c5a880]/40 uppercase tracking-widest select-none space-y-2">
        <p>© {new Date().getFullYear()} MAISON SATOSHI. ALL RIGHTS FORGED WITH PROOF-OF-WORK.</p>
        <p className="text-[9px] text-[#f7ede2]/25">
          "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks"
        </p>
      </footer>

      {/* Elegant Golden Parchment Whitepaper modal container */}
      <WhitepaperModal
        isOpen={isWhitepaperOpen}
        onClose={() => setIsWhitepaperOpen(false)}
      />

      {/* Exquisite toast banner alert */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 bg-[#120e0a] border border-[#c5a880] rounded shadow-2xl flex items-center space-x-3 text-xs font-serif tracking-widest text-[#ecd5b1]"
            id="toast-notification-banner"
          >
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 animate-pulse" />
            <span>{notification.toUpperCase()}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
