import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CalculatorState {
  billAmount: number;
  tipPercentage: number;
  peopleCount: number;
  taxPercentage: number;
  setBillAmount: (val: number) => void;
  setTipPercentage: (val: number) => void;
  setPeopleCount: (val: number) => void;
  setTaxPercentage: (val: number) => void;
}

export const useCalculatorStore = create<CalculatorState>()(persist((set) => ({
  billAmount: 0,
  tipPercentage: 15,
  peopleCount: 1,
  taxPercentage: 0,
  setBillAmount: (billAmount) => set({ billAmount }),
  setTipPercentage: (tipPercentage) => set({ tipPercentage }),
  setPeopleCount: (peopleCount) => set({ peopleCount }),
  setTaxPercentage: (taxPercentage) => set({ taxPercentage }),
}), { name: 'calculator-storage' }));