export interface WalletState {
  connected: boolean;
  address: string;
  balanceSats: number;
  balanceBtc: number;
  derivationPath: string;
  blockHeight: number;
}

export interface Transaction {
  id: string;
  txid: string;
  amountSats: number;
  recipient: string;
  feeRate: number;
  status: 'PENDING' | 'CONFIRMED';
  timestamp: string;
  blockHeight?: number;
}

export interface PriceData {
  btcToUsd: number;
  btcToChf: number;
  marketCapUsd: number;
  change24h: number;
  lastUpdated: string;
}

export interface Block {
  height: number;
  hash: string;
  txCount: number;
  sizeBytes: number;
  miner: string;
  timestamp: string;
  satsMined: number;
}

export type Language = 'EN' | 'DE' | 'FR' | 'ZH';
