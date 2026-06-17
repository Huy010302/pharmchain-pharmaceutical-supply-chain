export interface MockBlockchainTransaction {
  txHash: string;
  transactionType: string;
  submittedBy: string;
  payloadHash: string;
  timestamp: string;
  blockNumber: number;
  status: 'ENDORSED' | 'COMMITTED' | 'REJECTED';
}

const hashSeed = (value: string): string => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
};

export function generateMockHash(payload: unknown): string {
  const serializedPayload = JSON.stringify(payload);
  const first = hashSeed(serializedPayload);
  const second = hashSeed(`${serializedPayload}:${first}`);
  const third = hashSeed(`${first}:${second}:${Date.now()}`);
  return `0x${first}${second}${third}`.padEnd(66, '0').slice(0, 66);
}

export function submitMockTransaction(
  transactionType: string,
  submittedBy: string,
  payload: unknown
): MockBlockchainTransaction {
  const payloadHash = generateMockHash(payload);
  return {
    txHash: generateMockHash({ transactionType, submittedBy, payloadHash }),
    transactionType,
    submittedBy,
    payloadHash,
    timestamp: new Date().toISOString(),
    blockNumber: Math.floor(140000 + Math.random() * 9000),
    status: 'COMMITTED',
  };
}

export function verifyOffChainReference(storedHash: string, documentPayload: unknown): boolean {
  const recomputedHash = generateMockHash(documentPayload);
  return storedHash.slice(0, 12) === recomputedHash.slice(0, 12);
}

export function buildLedgerExplorerUrl(txHash: string): string {
  return `fabric://pharmchain/transactions/${txHash}`;
}
