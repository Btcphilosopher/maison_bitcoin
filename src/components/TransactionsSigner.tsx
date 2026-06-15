import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, ShieldCheck, HelpCircle, ArrowRight, ArrowDownRight, Clock } from 'lucide-react';
import { Transaction, WalletState } from '../types';

interface TransactionsSignerProps {
  wallet: WalletState;
  onTxSent: (amountSats: number) => void;
  recentTx: Transaction[];
  onAddTx: (tx: Transaction) => void;
}

export default function TransactionsSigner({
  wallet,
  onTxSent,
  recentTx,
  onAddTx,
}: TransactionsSignerProps) {
  const [recipient, setRecipient] = useState('bc1qswissalps7vk33r2n5wjs88vkycxms6v4ncfh8gp');
  const [amountSats, setAmountSats] = useState<string>('500000');
  const [feeRate, setFeeRate] = useState<number>(24); // sat/vB
  const [broadcasting, setBroadcasting] = useState(false);
  const [signingStep, setSigningStep] = useState<'IDLE' | 'SIGNING' | 'BROADCASTING' | 'SUCCESS'>('IDLE');
  const [signingError, setSigningError] = useState('');
  const [activeTab, setActiveTab] = useState<'SEND' | 'LEDGER'>('SEND');

  const handleTransmit = () => {
    // Basic validation
    setSigningError('');
    const sats = parseInt(amountSats);
    if (!recipient.trim()) {
      setSigningError('Sovereign recipient address is mandatory.');
      return;
    }
    if (isNaN(sats) || sats <= 0) {
      setSigningError('Transacted Satoshis must be greater than 0.');
      return;
    }
    if (wallet.connected && sats > wallet.balanceSats) {
      setSigningError('Insufficient balance inside Swiss ledger vault.');
      return;
    }

    // Begin multi-step premium blockchain transaction signing simulation
    setBroadcasting(true);
    setSigningStep('SIGNING');

    setTimeout(() => {
      setSigningStep('BROADCASTING');
      
      setTimeout(() => {
        setSigningStep('SUCCESS');
        
        // Finalize transaction
        const feeSats = feeRate * 140; // Approx virtual transaction weight
        const txId = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        const newTx: Transaction = {
          id: txId.slice(0, 8),
          txid: txId,
          amountSats: sats,
          recipient: recipient,
          feeRate: feeRate,
          status: 'PENDING',
          timestamp: new Date().toLocaleTimeString(),
        };

        onAddTx(newTx);
        onTxSent(sats + feeSats); // Subtract total debited balance

        setTimeout(() => {
          setBroadcasting(false);
          setSigningStep('IDLE');
          setAmountSats('');
        }, 1200);

      }, 1500);
    }, 1200);
  };

  return (
    <div className="p-6 rounded-lg bg-[#120e0a] border border-[#c5a880]/20 flex flex-col justify-between h-full">
      <div>
        {/* Component Title and description */}
        <div className="flex items-center justify-between border-b border-[#c5a880]/15 pb-3 mb-6">
          <div className="flex items-center space-x-2 text-[#c5a880]">
            <ShieldCheck className="w-4 h-4" />
            <h3 className="font-serif text-sm tracking-[0.2em] uppercase font-bold">SOVEREIGN TRANSMITTER</h3>
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('SEND')}
              className={`px-3 py-1 text-[10px] font-serif rounded tracking-widest ${
                activeTab === 'SEND' ? 'bg-[#c5a880]/15 text-[#ecd5b1] border border-[#c5a880]/30' : 'text-[#f7ede2]/50'
              }`}
            >
              TRANSMIT
            </button>
            <button
              onClick={() => setActiveTab('LEDGER')}
              className={`px-3 py-1 text-[10px] font-serif rounded tracking-widest relative ${
                activeTab === 'LEDGER' ? 'bg-[#c5a880]/15 text-[#ecd5b1] border border-[#c5a880]/30' : 'text-[#f7ede2]/50'
              }`}
            >
              MEMPOOL
              {recentTx.filter(t => t.status === 'PENDING').length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-500 rounded-full animate-ping" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'SEND' ? (
            <motion.div
              key="transmit-form"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-4"
            >
              {/* Recipient Address */}
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest flex justify-between">
                  <span>Recipient Swiss/SegWit/Taproot Public Key</span>
                  <span className="text-[9px] text-[#c5a880]/40 font-normal">Native Bech32 Validated</span>
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="bc1q..."
                  className="w-full bg-[#0e0b08]/80 border border-[#c5a880]/10 rounded p-3 text-xs font-mono text-[#f7ede2] outline-none focus:border-[#c5a880]/50"
                  id="recipient-addr-input"
                />
              </div>

              {/* Amount Transacted & Wallet Balance quick indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest">
                      Tx Volume (Satoshis)
                    </label>
                    <button
                      onClick={() => setAmountSats(Math.floor(wallet.balanceSats * 0.95).toString())}
                      className="text-[9px] hover:text-[#ecd5b1] transition-colors text-[#c5a880]/60 underline underline-offset-2"
                      title="Utilizes 95% buffer to accommodate transaction miner mining fee"
                    >
                      USE MAX
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={amountSats}
                      onChange={(e) => setAmountSats(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-[#0e0b08]/80 border border-[#c5a880]/10 rounded p-3 text-xs font-mono text-[#f7ede2] outline-none focus:border-[#c5a880]/50"
                      id="tx-amount-input"
                    />
                    <span className="absolute right-3 top-3 text-[10px] font-serif text-[#c5a880]/60">SATS</span>
                  </div>
                  <p className="text-[9px] font-mono text-[#c5a880]/50">
                    ≃ {amountSats ? (parseInt(amountSats) / 1e8).toFixed(8) : '0.00000000'} BTC
                  </p>
                </div>

                {/* Priority Selection slider */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-[#c5a880]/85 uppercase tracking-widest flex justify-between">
                    <span>Mempool Fee Priority</span>
                    <span className="text-[#ecd5b1] text-[10px] font-semibold">{feeRate} Sat/vByte</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { rate: 4, name: 'Eco' },
                      { rate: 24, name: 'Normal' },
                      { rate: 110, name: 'Swiss VIP' }
                    ].map((mode) => (
                      <button
                        key={mode.rate}
                        type="button"
                        onClick={() => setFeeRate(mode.rate)}
                        className={`py-2 border rounded text-[10px] font-mono uppercase transition-all ${
                          feeRate === mode.rate
                            ? 'border-[#c5a880] bg-[#c5a880]/15 text-[#ecd5b1]'
                            : 'border-[#c5a880]/10 text-[#f7ede2]/40 hover:border-[#c5a880]/20'
                        }`}
                      >
                        {mode.name}
                      </button>
                    ))}
                  </div>
                  <p className="text-[9px] font-mono text-[#c5a880]/40">
                    Estimated weight mining cost: {feeRate * 140} Satoshis
                  </p>
                </div>
              </div>

              {/* Error logs container */}
              {signingError && (
                <p className="text-[10px] font-mono text-red-500 uppercase tracking-wide">
                  ⚠ Error: {signingError}
                </p>
              )}

              {/* Transaction broadcasting stepper modal */}
              {broadcasting ? (
                <div className="p-4 rounded border border-[#c5a880]/20 bg-[#0e0b08]/90 text-center space-y-3 font-mono text-xs">
                  {signingStep === 'SIGNING' && (
                    <div className="space-y-2">
                      <div className="w-5 h-5 border-2 border-t-transparent border-[#c5a880] rounded-full animate-spin mx-auto" />
                      <p className="text-[#ecd5b1] uppercase animate-pulse">DERIVING PRIVATE BIP32 KEY SIGNATURE...</p>
                      <p className="text-[9px] text-[#f7ede2]/30">Securing Elliptic Curve ECDSA with local random hashes</p>
                    </div>
                  )}
                  {signingStep === 'BROADCASTING' && (
                    <div className="space-y-2">
                      <div className="w-5 h-5 border-2 border-t-transparent border-[#ced4da] rounded-full animate-spin mx-auto" />
                      <p className="text-yellow-500 uppercase">TRANSMITTING SIGNED BYTECODE TO SWISS NODES...</p>
                      <p className="text-[9px] text-[#f7ede2]/30">Propagating hex payload through deep-granite relay bunkers</p>
                    </div>
                  )}
                  {signingStep === 'SUCCESS' && (
                    <div className="space-y-1">
                      <CheckCircle2 className="w-6 h-6 text-green-500 mx-auto animate-bounce" />
                      <p className="text-green-500 uppercase font-serif tracking-widest font-bold">TRANSMISSION COMPLETED!</p>
                      <p className="text-[9px] text-[#c5a880]">Broadcast payload safely entered Alpine mempool registry</p>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleTransmit}
                  className="w-full py-3.5 rounded text-xs tracking-[0.25em] font-serif font-bold text-[#f7ede2] border border-[#c5a880]/40 bg-[#c5a880]/5 hover:bg-[#c5a880]/15 transition-all outline-none"
                  id="btn-sign-transmit"
                >
                  SIGN & BROADCAST TRANSACTION
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="ledger-vessel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3.5 min-h-[250px] overflow-y-auto max-h-[300px] pr-2"
            >
              <div className="flex justify-between text-[10px] font-mono text-[#c5a880]/60 border-b border-[#c5a880]/10 pb-1 uppercase tracking-wider">
                <span>PENDING TX DATA</span>
                <span>STATUS / MINING FEE</span>
              </div>

              {recentTx.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <Clock className="w-6 h-6 text-[#c5a880]/30 mb-2" />
                  <p className="text-[10px] font-mono text-[#f7ede2]/40 uppercase tracking-widest">Alpine Mempool is clear</p>
                  <p className="text-[9px] font-mono text-[#c5a880]/30 max-w-[200px] mt-0.5">Submit a transaction to register byte logs inside Swiss blockchain nodes.</p>
                </div>
              ) : (
                recentTx.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3 bg-[#0e0b08]/80 border border-[#c5a880]/10 rounded flex justify-between items-start font-mono text-[10px] hover:border-[#c5a880]/20 transition-all leading-normal"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1">
                        <ArrowDownRight className="w-3.5 h-3.5 text-[#c5a880]" />
                        <span className="font-bold text-[#ecd5b1]">{tx.amountSats.toLocaleString()} SATS</span>
                      </div>
                      <p className="text-[8px] text-[#f7ede2]/40 truncate max-w-[180px] sm:max-w-xs">
                        Recipient: {tx.recipient}
                      </p>
                      <p className="text-[8px] text-[#c5a880]/50 uppercase">
                        TxId: {tx.txid.slice(0, 16)}...
                      </p>
                    </div>

                    <div className="text-right space-y-1 select-none">
                      <span
                        className={`text-[8.5px] px-1.5 py-0.5 rounded-full font-bold ${
                          tx.status === 'CONFIRMED'
                            ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                            : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 animate-pulse'
                        }`}
                      >
                        ● {tx.status}
                      </span>
                      <p className="text-[8px] text-[#f7ede2]/30 mt-1">
                        {tx.feeRate} sat/vB
                      </p>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Balance visual representation banner */}
      <div className="border-t border-[#c5a880]/10 pt-4 mt-6 flex justify-between items-center text-[10px] font-mono text-[#c5a880]/70 uppercase tracking-widest">
        <span>Available Safe Balance:</span>
        <span className="font-serif text-xs font-semibold text-[#f7ede2]">
          {(wallet.balanceSats / 1e8).toFixed(8)} BTC
        </span>
      </div>
    </div>
  );
}
