import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Shield } from 'lucide-react';

export default function SatoshiTerminal() {
  const [history, setHistory] = useState<string[]>([
    'MAISON SATOSHI SECURE CYPHERPUNKS TERMINAL [V1.21]',
    'DECIDED BY PHYSICS, FORGED IN CODE. ZERO TRUST.',
    'Type "help" to list available cryptographic protocols.',
    '',
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    switch (cmd) {
      case 'help':
        response = [
          `> ${inputVal}`,
          'AVAILABLE PROTOCOLS:',
          '  genesis     - Retrieve the timeless message inside Block #0.',
          '  scarcity    - Review mathematical proofs regarding absolute scarcity limits.',
          '  hal         - Decode the historic email exchanged between Hal Finney and Satoshi.',
          '  hash        - Simulate mining hashing calculations locked in Swiss nodes.',
          '  clear       - Purge local terminal buffers.',
        ];
        break;
      case 'genesis':
        response = [
          `> ${inputVal}`,
          'BLOCK 0 TIMESTAMP: 2009-01-03 18:15:05 UTC',
          'IMMUTABLE RAW COINBASE REMITTANCE:',
          '--------------------------------------------------------------------------------',
          ' "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks" ',
          '--------------------------------------------------------------------------------',
          'Maison Satoshi Decree: Sovereign proof of work is the antidote to fiat dilution.',
        ];
        break;
      case 'scarcity':
        response = [
          `> ${inputVal}`,
          'MATHEMATICAL HARD CAP INDEX:',
          '  Total possible units : 20,999,999.9769 BTC',
          '  Satoshis per coin    : 100,000,000',
          '  Emission Half-life   : 210,000 blocks (~4 years)',
          '  Current Reward State : 3.125 BTC per Block',
          'Scarcity exists on a cosmic scale. There is no alternative currency backing.',
        ];
        break;
      case 'hal':
        response = [
          `> ${inputVal}`,
          'EXTRACTED INTEL FROM JANUARY 11, 2009:',
          '  From: Hal Finney <hal@finney.org>',
          '  To: Satoshi Nakamoto <satoshi@gmx.com>',
          '  Subject: Re: Bitcoin v0.1 released',
          '  "I ran it on an Intel Core 2 Duo, generating block heights immediately.',
          '   This protocol represents a giant leap forward in digital sound money..."',
        ];
        break;
      case 'hash':
        const randomHash = '000000000000000000' + Array.from({ length: 38 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        response = [
          `> ${inputVal}`,
          'ACTIVATING HIGH-ENERGY THERMAL CHIPS...',
          'RUNNING DOUBLE SHA-256 PROOF-OF-WORK CALCULATIONS...',
          'BLOCK CANDIDATE FOUND!',
          `  Nonce Index     : ${Math.floor(Math.random() * 2100000)}`,
          `  Verified Hash   : ${randomHash}`,
          'Swiss vault mining node successfully updated.',
        ];
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        response = [
          `> ${inputVal}`,
          `Command "${cmd}" unrecognized by Swiss core nodes. Type "help" to list protocols.`,
        ];
    }

    setHistory((prev) => [...prev, ...response, '']);
    setInputVal('');
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="p-6 rounded-lg bg-[#0e0b08] border border-[#c5a880]/20 flex flex-col justify-between font-mono text-xs text-[#ecd5b1] h-[340px]">
      <div className="flex items-center space-x-2 text-[#c5a880] mb-3 border-b border-[#c5a880]/15 pb-2">
        <Terminal className="w-3.5 h-3.5" />
        <span className="font-serif tracking-[0.25em] text-[10px] font-bold uppercase">CYPHERPUNK CONGRUENCE CORE</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-1 mb-4 pr-2 selection:bg-[#c5a880]/30 selection:text-white scrollbar-thin">
        {history.map((line, idx) => (
          <p key={idx} className={line.startsWith('>') ? 'text-[#c5a880] font-bold' : 'text-[#f7ede2]/80 font-light'}>
            {line}
          </p>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <form onSubmit={handleCommandSubmit} className="flex items-center border-t border-[#c5a880]/10 pt-2 text-[#c5a880]">
        <span className="text-[#c5a880] mr-2 select-none font-bold">&gt;&gt;</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type a cryptographic command (e.g. help, scarcity, genesis)..."
          className="flex-1 bg-transparent border-none outline-none text-xs text-[#f7ede2] font-mono placeholder-[#c5a880]/30"
          id="terminal-cli-input"
          autoComplete="off"
        />
      </form>
    </div>
  );
}
