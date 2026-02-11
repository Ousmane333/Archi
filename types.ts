
export enum Chapter {
  NUMERATION = 'NUMERATION',
  CODAGE = 'CODAGE',
  BOOLEAN = 'BOOLEAN'
}

export interface ConversionStep {
  operation: string;
  result: string;
  remainderOrCarry?: string;
}

export type SignedEncoding = 'VAS' | 'C1' | 'C2';
