
export const decimalToBinary = (num: number, bits: number = 8): string => {
  return (num >>> 0).toString(2).padStart(bits, '0').slice(-bits);
};

export const decimalToHex = (num: number): string => {
  return num.toString(16).toUpperCase();
};

export const binaryToVAS = (num: number, bits: number): string => {
  const isNegative = num < 0;
  const absVal = Math.abs(num);
  const binary = absVal.toString(2).padStart(bits - 1, '0').slice(-(bits - 1));
  return (isNegative ? '1' : '0') + binary;
};

export const binaryToC1 = (num: number, bits: number): string => {
  if (num >= 0) return binaryToVAS(num, bits);
  const vas = binaryToVAS(num, bits);
  return vas.split('').map(bit => bit === '0' ? '1' : '0').join('');
};

export const binaryToC2 = (num: number, bits: number): string => {
  if (num >= 0) return binaryToVAS(num, bits);
  const c1 = binaryToC1(num, bits);
  const intVal = parseInt(c1, 2);
  return (intVal + 1).toString(2).padStart(bits, '0').slice(-bits);
};

/**
 * Custom encoding for educational format: 0.M * 2^(E-128)
 * Handles special cases: NaN, Infinity
 * @param val The decimal value to encode
 * @param mantissaBits Number of bits for the mantissa (23 for simple, 52 for double)
 * @param expBits Number of bits for the exponent (8 for simple, 11 for double)
 */
export const encodeCustomFloat = (val: number, mantissaBits: number = 23, expBits: number = 8) => {
  const maxExpValue = Math.pow(2, expBits) - 1;
  const allOnesExp = '1'.repeat(expBits);

  // Handle NaN
  if (isNaN(val)) {
    return { 
      sign: '0', 
      exponent: allOnesExp, 
      mantissa: '1' + '0'.repeat(mantissaBits - 1),
      realExp: maxExpValue - 128 
    };
  }

  // Handle Infinities
  if (!isFinite(val)) {
    return { 
      sign: val < 0 ? '1' : '0', 
      exponent: allOnesExp, 
      mantissa: '0'.repeat(mantissaBits),
      realExp: maxExpValue - 128 
    };
  }

  if (val === 0) return { 
    sign: '0', 
    exponent: '0'.repeat(expBits), 
    mantissa: '0'.repeat(mantissaBits),
    realExp: -128 
  };
  
  const isNegative = val < 0;
  let absVal = Math.abs(val);
  let exponent = 0;

  // Normalization to 0.M format (0.5 <= M < 1)
  if (absVal >= 1) {
    while (absVal >= 1) {
      absVal /= 2;
      exponent++;
    }
  } else if (absVal > 0 && absVal < 0.5) {
    while (absVal < 0.5) {
      absVal *= 2;
      exponent--;
    }
  }

  // Fractional part to binary string
  let frac = absVal;
  let mantissaStr = "";
  for (let i = 0; i < mantissaBits; i++) {
    frac *= 2;
    if (frac >= 1) {
      mantissaStr += "1";
      frac -= 1;
    } else {
      mantissaStr += "0";
    }
  }

  const storedExponent = exponent + 128;
  // Ensure we don't hit the all-ones exponent unless it's infinity
  const clampedStoredExp = Math.min(storedExponent, maxExpValue - 1);
  const binaryExp = Math.max(0, clampedStoredExp).toString(2).padStart(expBits, '0').slice(-expBits);

  return {
    sign: isNegative ? '1' : '0',
    exponent: binaryExp,
    mantissa: mantissaStr,
    realExp: exponent
  };
};

export const floatToIEEE754 = (val: number) => {
  return encodeCustomFloat(val, 23, 8);
};

export const floatToDouble754 = (val: number) => {
  return encodeCustomFloat(val, 52, 11);
};

export const normalizeToZeroDotM = (val: number) => {
  const result = encodeCustomFloat(val, 23, 8);
  const steps = [
    `Valeur absolue : ${Math.abs(val)}`,
    `Normalisation 0.M : 0.${result.mantissa.slice(0, 8)}... * 2^${result.realExp}`,
    `Exposant avec biais 128 : ${result.realExp} + 128 = ${parseInt(result.exponent, 2)}`
  ];

  return {
    ...result,
    binaryExponent: result.exponent,
    steps: steps,
    exponent: result.realExp
  };
};

export const reconstructFromZeroDotM = (signBit: string, expBits: string, mantissaBits: string) => {
  const sign = signBit === '1' ? -1 : 1;
  const expValue = parseInt(expBits, 2);
  const realExp = expValue - 128;
  
  const maxExpValue = Math.pow(2, expBits.length) - 1;
  if (expValue === maxExpValue) {
    if (mantissaBits.includes('1')) return NaN;
    return sign * Infinity;
  }

  let mantissaValue = 0;
  for (let i = 0; i < mantissaBits.length; i++) {
    if (mantissaBits[i] === '1') {
      mantissaValue += Math.pow(2, -(i + 1));
    }
  }
  
  return sign * mantissaValue * Math.pow(2, realExp);
};
