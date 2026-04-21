import { GateType } from '../types/circuit';

export const gateLogic: Record<GateType, (inputs: boolean[]) => boolean> = {
  AND: (inputs) => inputs.every((v) => v),
  OR: (inputs) => inputs.some((v) => v),
  XOR: (inputs) => inputs.filter((v) => v).length % 2 === 1,
  XNOR: (inputs) => inputs.filter((v) => v).length % 2 === 0,
  NAND: (inputs) => !inputs.every((v) => v),
  NOR: (inputs) => !inputs.some((v) => v),
  NOT: (inputs) => !inputs[0],
};

export const getGateInputCount = (gateType: GateType): number => {
  if (gateType === 'NOT') return 1;
  return 2;
};

export const getGateDisplayName = (gateType: GateType): string => {
  const names: Record<GateType, string> = {
    AND: 'AND',
    OR: 'OR',
    XOR: 'XOR',
    XNOR: 'XNOR',
    NAND: 'NAND',
    NOR: 'NOR',
    NOT: 'NOT',
  };
  return names[gateType];
};
