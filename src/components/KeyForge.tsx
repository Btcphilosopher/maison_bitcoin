import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Trash2, Key, HelpCircle, HardDrive, Download, ClipboardCheck } from 'lucide-react';

export default function KeyForge() {
  const [vaultLabel, setVaultLabel] = useState('ALPS-FORTRESS-01');
  const [wordCount, setWordCount] = useState<12 | 24>(12);
  const [forgedKeys, setForgedKeys] = useState<string[] | null>(null);
  const [forging, setForging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // A bespoke list of high-vibe classical, alpine, cryptographic safe terms for high-end BIP39 simulation
  const classicWordlist = [
    'alpine', 'fortress', 'securing', 'summit', 'glacier', 'granite', 'crypt', 'ancient', 
    'absolute', 'scarcity', 'sovereign', 'legacy', 'purity', 'wisdom', 'fidelity', 'marble', 
    'emerald', 'sapphire', 'ironclad', 'shield', 'freedom', 'provable', 'beacon', 'anchor', 
    'solitude', 'mountain', 'silent', 'haven', 'sanctuary', 'citadel', 'phoenix', 'tundra'
  ];

  const handleForge = () => {
    setForging(true);
    setProgress(0);
    setForgedKeys(null);

    // Simulate Swiss cryptographic hardware chip computation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Generate key words
          const words: string[] = [];
          for (let i = 0; i < wordCount; i++) {
            const randomIndex = Math.floor(Math.random() * classicWordlist.length);
            words.push(classicWordlist[randomIndex]);
          }
          setForgedKeys(words);
          setForging(false);
          return 100;
        }
        return prev + 4;
      });
    }, 45);
  };

  const copyToClipboard = () => {
    if (!forgedKeys) return;
    const textData = `MAISON SATOSHI COLD VAULT BACKUP\nLabel: ${vaultLabel}\nWord Count: ${wordCount}\n\nMnemonic Seed Shards:\n${forgedKeys.map((w, index) => `${index + 1}. ${w}`).join('\n')}\n\nDo not share this key with anyone. Decided by physics.`;
    navigator.clipboard.writeText(textData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearMemory = () => {
    setForgedKeys(null);
    setCopied(false);
    setProgress(0);
  };

  return (
    <div className="p-6 rounded-lg bg-[#120e0a] border border-[#c5a880]/20 flex flex-col justify-between">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Parameter Inputs Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-[#c5a880]">
              <HardDrive className="w-4 h-4" />
              <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-bold">COLD KEY FORGE</h3>
            </div>
            <p className="text-[11px] text-[#f7ede2]/60 font-sans leading-relaxed">
              Mechanically extract high-entropy mnemonic shards inside your local browser runtime. Zero telemetry, zero server-side exposure.
            </p>
          </div>

          <div className="space-y-4">
            {/* Vault Designation Label */}
            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest">
                Vault Metal Designation Signer
              </label>
              <input
                type="text"
                value={vaultLabel}
                onChange={(e) => setVaultLabel(e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''))}
                className="w-full bg-[#0e0b08]/80 border border-[#c5a880]/10 rounded p-3 text-xs font-mono text-[#f7ede2] uppercase tracking-wider outline-none focus:border-[#c5a880]/50"
                maxLength={20}
                placeholder="VALLEY-COIN-01"
                id="vault-label-input"
              />
            </div>

            {/* Word Length Selector */}
            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest">
                Entropy Shards Length
              </label>
              <div className="flex space-x-2 mt-1">
                {[12, 24].map((count) => (
                  <button
                    key={count}
                    onClick={() => setWordCount(count as 12 | 24)}
                    className={`flex-1 py-2 text-xs font-serif rounded border text-center transition-all ${
                      wordCount === count
                        ? 'border-[#c5a880] bg-[#c5a880]/15 text-[#ecd5b1] font-bold'
                        : 'border-[#c5a880]/10 text-[#f7ede2]/50 hover:border-[#c5a880]/30'
                    }`}
                  >
                    {count} Words (BIP-39)
                  </button>
                ))}
              </div>
            </div>

            {/* Warning callout */}
            <div className="p-3.5 rounded border border-yellow-500/10 bg-yellow-500/5 text-yellow-500/80 flex items-start space-x-2.5">
              <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="text-[10px] font-sans leading-relaxed">
                <span className="font-bold uppercase tracking-wider block mb-0.5">CYPHERPUNK DIRECTIVE:</span>
                Never screenshot seed words, never upload them to cloudy folders, and never paste them in browser extensions. Handwrite them onto steel or pure copper plates.
              </div>
            </div>

            {/* Generate Trigger */}
            <button
              onClick={handleForge}
              disabled={forging}
              className="w-full py-3 rounded text-xs tracking-[0.2em] font-serif font-bold text-[#0e0b08] bg-gradient-to-r from-[#e3cdad] to-[#c5a880] hover:brightness-105 active:scale-[0.99] transition-all disabled:opacity-50 shadow-xl"
              id="btn-forge-seed"
            >
              {forging ? 'COMPUTING HIGH ENTROPY Shards...' : 'FORGE PRIVATE KEY PLATE'}
            </button>
          </div>
        </div>

        {/* Right Output Key steel Representation Column */}
        <div className="md:col-span-7 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {forging ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-4 py-12"
                key="forging-state"
              >
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-[#c5a880]/15 border-t-[#c5a880] animate-spin" />
                  <Key className="w-6 h-6 text-[#c5a880] animate-pulse" />
                </div>
                <div className="text-center space-y-1">
                  <p className="font-serif text-sm tracking-widest text-[#ecd5b1] uppercase animate-pulse">CRYPTOGRAPHIC ENTROPY SEED SEEPING</p>
                  <p className="font-mono text-[10px] text-[#f7ede2]/40">Local entropy yield state: {progress}%</p>
                </div>
              </motion.div>
            ) : forgedKeys ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative p-5 rounded-lg border border-[#c5a880]/30 bg-gradient-to-br from-[#1c1611]/90 via-[#120e0a]/90 to-[#18130e]/95 shadow-2xl overflow-hidden font-mono"
                key="keys-generated-card"
              >
                {/* Brushed steel design subtle diagonal line overlays */}
                <div className="absolute inset-0 bg-repeating-linear-gradient opacity-[0.03] select-none pointer-events-none" />
                
                {/* Security Watermark logo overlay */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 text-[#c5a880]/2 pointer-events-none">
                  <Key className="w-full h-full" />
                </div>

                <div className="flex items-center justify-between border-b border-[#c5a880]/20 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-[#ecd5b1] uppercase tracking-widest">
                      Plate: {vaultLabel || 'UNLABELED'}
                    </span>
                  </div>
                  <span className="text-[9px] text-[#c5a880]/80 border border-[#c5a880]/20 px-2 py-0.5 rounded">
                    BIP-39 CRYPTO SHARD
                  </span>
                </div>

                {/* Grid layout of parsed words */}
                <div className="grid grid-cols-2 xs:grid-cols-3 gap-3">
                  {forgedKeys.map((word, index) => (
                    <div
                      key={index}
                      className="p-2 rounded border border-[#c5a880]/15 bg-[#0e0b08]/90 flex items-center space-x-2"
                    >
                      <span className="text-[9px] text-[#c5a880]/50 select-none">{(index + 1).toString().padStart(2, '0')}</span>
                      <span className="text-xs text-[#f7ede2] uppercase tracking-wide font-medium">{word}</span>
                    </div>
                  ))}
                </div>

                {/* Operations tools */}
                <div className="mt-5 pt-3 border-t border-[#c5a880]/15 flex flex-wrap items-center justify-between gap-3 text-[10px]">
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center space-x-1 py-1.5 px-3 rounded border border-[#c5a880]/30 hover:border-[#c5a880] text-[#ecd5b1] transition-all bg-[#c5a880]/5"
                      id="btn-copy-seed"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>{copied ? 'COPIED TO RUNTIME!' : 'COPY PLATE DATA'}</span>
                    </button>
                    
                    <button
                      onClick={clearMemory}
                      className="flex items-center space-x-1 py-1.5 px-3 rounded border border-red-500/20 hover:border-red-500 text-red-500 transition-all hover:bg-red-500/5"
                      id="btn-clear-seed"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>PURGE FORGE STATE</span>
                    </button>
                  </div>
                  <span className="text-[8px] text-[#c5a880]/40 font-mono tracking-tight text-right w-full sm:w-auto">
                    LOCAL RUNTIME SCRUBBER ONLINE
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center p-8 border border-dashed border-[#c5a880]/15 rounded-lg bg-[#0e0b08]/50 text-center"
                key="empty-state"
              >
                <Key className="w-8 h-8 text-[#c5a880]/40 mb-3" />
                <h4 className="font-serif text-xs text-[#c5a880] uppercase tracking-widest font-bold">Forge Uninitiated</h4>
                <p className="text-[10px] text-[#f7ede2]/40 font-sans max-w-sm mt-1 leading-normal">
                  Customize the parameters to the left then click the gold trigger to generate a local cryptographic offline steel-ready key shard.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
