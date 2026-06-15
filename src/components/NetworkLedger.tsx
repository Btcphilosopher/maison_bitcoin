import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Award, Activity, RefreshCw, Calculator, Layers, Server } from 'lucide-react';
import { PriceData, Block } from '../types';

export default function NetworkLedger() {
  const [loading, setLoading] = useState(false);
  const [calcBtc, setCalcBtc] = useState<string>('0.21');
  const [calcChf, setCalcChf] = useState<string>('');
  
  // High-end fallback static mock pricing matching Swiss gold values if API is down or rate-limited
  const [price, setPrice] = useState<PriceData>({
    btcToUsd: 138421.42,
    btcToChf: 124579.18,
    marketCapUsd: 2712953118942,
    change24h: 3.48,
    lastUpdated: new Date().toLocaleTimeString(),
  });

  const [blocks, setBlocks] = useState<Block[]>([
    {
      height: 847294,
      hash: '0000000000000000000021b34a1bc9ebd2f8d39c0bc2100021ae67',
      txCount: 3124,
      sizeBytes: 1589410,
      miner: 'Maison Swiss Fort',
      timestamp: 'Just now',
      satsMined: 312500000,
    },
    {
      height: 847293,
      hash: '000000000000000000001a4e12c1bbd0ca2da0ec64de91beffa120',
      txCount: 2284,
      sizeBytes: 1238910,
      miner: 'ASIC Alps Force',
      timestamp: '9 minutes ago',
      satsMined: 312500000,
    },
    {
      height: 847292,
      hash: '000000000000000000005dcb1980cfb1e2e92ec4958efbeef2a2e4',
      txCount: 4012,
      sizeBytes: 1891240,
      miner: 'Satoshi Sanctuary',
      timestamp: '19 minutes ago',
      satsMined: 312500000,
    },
  ]);

  const [simulatedBlockHeight, setSimulatedBlockHeight] = useState(847294);

  // Fetch true live prices with robust fallbacks
  const fetchLiveBtcPrice = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,chf&include_market_cap=true&include_24hr_change=true');
      if (res.ok) {
        const data = await res.json();
        if (data && data.bitcoin) {
          setPrice({
            btcToUsd: data.bitcoin.usd,
            btcToChf: data.bitcoin.chf,
            marketCapUsd: data.bitcoin.usd_market_cap,
            change24h: data.bitcoin.usd_24h_change,
            lastUpdated: new Date().toLocaleTimeString(),
          });
        }
      }
    } catch (e) {
      console.warn('Coingecko limited or offline, maintaining Swiss absolute ledger prices.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveBtcPrice();
    // Simulate mining loop - every 60 seconds add a simulated block to ledger
    const interval = setInterval(() => {
      setSimulatedBlockHeight((prev) => {
        const nextHeight = prev + 1;
        const newBlock: Block = {
          height: nextHeight,
          hash: '000000000000000000' + Array.from({ length: 38 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
          txCount: Math.floor(Math.random() * 2000) + 1500,
          sizeBytes: Math.floor(Math.random() * 600000) + 1200000,
          miner: Math.random() > 0.5 ? 'Maison Swiss Fort' : 'Geneva Cipher Ridge',
          timestamp: 'Just now',
          satsMined: 312500000,
        };
        setBlocks((prevBlocks) => [
          newBlock,
          ...prevBlocks.map((b) => {
            if (b.timestamp === 'Just now') return { ...b, timestamp: '10 minutes ago' };
            if (b.timestamp.includes('9 minutes')) return { ...b, timestamp: '19 minutes ago' };
            if (b.timestamp.includes('19 minutes')) return { ...b, timestamp: '29 minutes ago' };
            return b;
          }).slice(0, 4),
        ]);
        return nextHeight;
      });
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Update calculators on state changes
  useEffect(() => {
    const btcVal = parseFloat(calcBtc);
    if (!isNaN(btcVal)) {
      setCalcChf((btcVal * price.btcToChf).toFixed(2));
    } else {
      setCalcChf('');
    }
  }, [calcBtc, price.btcToChf]);

  const handleChfChange = (val: string) => {
    setCalcChf(val);
    const chfVal = parseFloat(val);
    if (!isNaN(chfVal)) {
      setCalcBtc((chfVal / price.btcToChf).toFixed(8));
    } else {
      setCalcBtc('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Dynamic Price ticker bar styled for gold Swiss banking look */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ticker 1: BTC in CHF */}
        <div className="p-5 rounded-lg bg-[#14100c]/80 border border-[#c5a880]/15 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-xs font-mono text-[#c5a880]/15 group-hover:text-[#c5a880]/30 transition-colors uppercase">
            CHF
          </div>
          <p className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880]/70 uppercase">Bitcoin Swiss Value</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="font-serif text-2xl font-semibold text-[#f7ede2]">
              ₣{price.btcToChf.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center space-x-1.5 mt-2 text-[10px] font-mono">
            <span className={price.change24h >= 0 ? 'text-green-500' : 'text-red-500'}>
              {price.change24h >= 0 ? '▲' : '▼'} {price.change24h.toFixed(2)}%
            </span>
            <span className="text-[#f7ede2]/30">| 24h Yield</span>
          </div>
        </div>

        {/* Ticker 2: BTC in USD */}
        <div className="p-5 rounded-lg bg-[#14100c]/80 border border-[#c5a880]/15 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-xs font-mono text-[#c5a880]/15 group-hover:text-[#c5a880]/30 transition-colors uppercase">
            USD
          </div>
          <p className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880]/70 uppercase">Global Hard Value</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="font-serif text-2xl font-semibold text-[#f7ede2]">
              ${price.btcToUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center space-x-1.5 mt-2 text-[10px] font-mono text-[#f7ede2]/40">
            <span>Market cap: ${(price.marketCapUsd / 1e12).toFixed(3)}T USD</span>
          </div>
        </div>

        {/* Ticker 3: Alpine Block Height */}
        <div className="p-5 rounded-lg bg-[#14100c]/80 border border-[#c5a880]/15 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 text-xs font-mono text-[#c5a880]/15 group-hover:text-[#c5a880]/30 transition-colors uppercase">
            IMMUTABLE
          </div>
          <p className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880]/70 uppercase">Consensus Height</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="font-mono text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#ecd5b1] to-[#c5a880] tracking-wider animate-pulse">
              #{simulatedBlockHeight}
            </span>
          </div>
          <div className="flex items-center space-x-2 mt-2 text-[10px] font-mono text-[#f7ede2]/40">
            <Activity className="w-3 h-3 text-[#c5a880] animate-spin" />
            <span>Alps nodes synchronized</span>
          </div>
        </div>

        {/* Ticker 4: Proof Of Work stats */}
        <div className="p-5 rounded-lg bg-[#14100c]/80 border border-[#c5a880]/15 relative overflow-hidden group">
          <button
            onClick={fetchLiveBtcPrice}
            disabled={loading}
            className="absolute top-3 right-3 text-[#c5a880]/50 hover:text-[#c5a880] active:rotate-180 transition-all duration-500"
            style={{ pointerEvents: 'auto' }}
            title="Sovereign Query Refresh"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <p className="text-[10px] font-mono tracking-[0.25em] text-[#c5a880]/70 uppercase">Ledger Status</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="font-serif text-lg font-medium text-[#f7ede2] uppercase tracking-wide">
              SWISS SECURE
            </span>
          </div>
          <div className="flex items-center space-x-1 mt-2 text-[10px] font-mono text-[#c5a880]">
            <span>Synced: {price.lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Calculator and Synced Block Chain Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left pane: Swiss Sovereign Wealth calculator */}
        <div className="lg:col-span-5 p-6 rounded-lg bg-[#120e0a] border border-[#c5a880]/20 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 text-[#c5a880] mb-2">
              <Calculator className="w-4 h-4" />
              <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-bold">SOVEREIGN CALCULATOR</h3>
            </div>
            <p className="text-[11px] text-[#f7ede2]/60 font-sans mb-5 leading-relaxed">
              Exhaustively convert satoshi values to pristine Swiss Franc (CHF) reserves aligned with real-time computational exchange rates.
            </p>
          </div>

          <div className="space-y-4">
            {/* BTC input field */}
            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest">
                Sovereign Bitcoin Amount (BTC)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={calcBtc}
                  onChange={(e) => setCalcBtc(e.target.value)}
                  placeholder="0.00"
                  step="0.0001"
                  className="w-full bg-[#0e0b08]/80 border border-[#c5a880]/20 rounded p-3 text-sm font-mono text-[#f7ede2] focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880]/40 outline-none"
                  id="calc-btc-input"
                />
                <span className="absolute right-3 top-3.5 text-xs font-serif text-[#c5a880]/60 tracking-wider">
                  BTC
                </span>
              </div>
              <p className="text-[10px] font-mono text-[#c5a880]/50">
                ≃ {calcBtc ? (parseFloat(calcBtc) * 1e8).toLocaleString() : 0} Satoshis
              </p>
            </div>

            {/* CHF translation field */}
            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest">
                Equivalent Swiss Francs (CHF)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={calcChf}
                  onChange={(e) => handleChfChange(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full bg-[#0e0b08]/80 border border-[#c5a880]/20 rounded p-3 text-sm font-mono text-[#f7ede2] focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880]/40 outline-none"
                  id="calc-chf-input"
                />
                <span className="absolute right-3 top-3.5 text-xs font-serif text-[#c5a880]/60 tracking-wider">
                  CHF
                </span>
              </div>
            </div>
          </div>

          {/* Golden exchange rate index */}
          <div className="pt-3 border-t border-[#c5a880]/10 text-[10px] font-mono text-[#f7ede2]/40 flex items-center justify-between">
            <span>1 Satoshi (0.00000001 BTC)</span>
            <span className="text-[#c5a880]">₣{(price.btcToChf / 1e8).toFixed(6)} CHF</span>
          </div>
        </div>

        {/* Right pane: Alpine Node Block Ledger */}
        <div className="lg:col-span-7 p-6 rounded-lg bg-[#120e0a] border border-[#c5a880]/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2 text-[#c5a880]">
                <Layers className="w-4 h-4 animate-pulse" />
                <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-bold">SWISS NODE LEDGER</h3>
              </div>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#c5a880]/15 text-[#ecd5b1] border border-[#c5a880]/30">
                LIVE STATUS
              </span>
            </div>
            <p className="text-[11px] text-[#f7ede2]/60 font-sans mb-4 leading-relaxed">
              Cryptographic blocks verified and verified locally inside Alpine servers.
            </p>
          </div>

          <div className="space-y-3">
            {blocks.map((block) => (
              <motion.div
                key={block.height}
                layoutId={`block-${block.height}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="p-3.5 rounded border border-[#c5a880]/10 bg-[#0e0b08]/70 hover:border-[#c5a880]/35 transition-colors group flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-[#ecd5b1]">#{block.height}</span>
                    <span className="text-[10px] font-mono bg-[#c5a880]/10 text-[#ecd5b1]/80 px-1.5 py-0.5 rounded">
                      {block.miner}
                    </span>
                  </div>
                  <p className="text-[9px] font-mono text-[#f7ede2]/40 truncate max-w-[240px] sm:max-w-md">
                    Hash: {block.hash}
                  </p>
                </div>
                <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto text-[10px] font-mono">
                  <span className="text-[#f7ede2]/50">{block.timestamp}</span>
                  <span className="text-[#c5a880] mt-0.5">
                    {(block.satsMined / 1e8).toFixed(4)} BTC Reward
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
