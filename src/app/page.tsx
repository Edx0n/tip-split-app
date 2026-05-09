"use client";
import { useCalculatorStore } from '@/store/useCalculatorStore';
import { InputGroup } from '@/components/InputGroup';

export default function Home() {
  const { billAmount, tipPercentage, peopleCount, taxPercentage, setBillAmount, setTipPercentage, setPeopleCount, setTaxPercentage } = useCalculatorStore();

  const taxAmount = (billAmount * taxPercentage) / 100;
  const tipAmount = (billAmount * tipPercentage) / 100;
  const total = billAmount + taxAmount + tipAmount;
  const perPerson = peopleCount > 0 ? total / peopleCount : 0;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Tip Split</h1>
        <div className="space-y-4">
          <InputGroup label="Bill Amount ($)" value={billAmount} onChange={setBillAmount} />
          <InputGroup label="Tip (%)" value={tipPercentage} onChange={setTipPercentage} />
          <InputGroup label="Tax (%)" value={taxPercentage} onChange={setTaxPercentage} />
          <InputGroup label="Number of People" value={peopleCount} onChange={setPeopleCount} min={1} />
        </div>
        <div className="mt-8 p-6 bg-blue-50 rounded-2xl">
          <div className="flex justify-between text-lg font-semibold text-blue-900">
            <span>Per Person</span>
            <span>${perPerson.toFixed(2)}</span>
          </div>
          <div className="mt-2 text-sm text-blue-700 flex justify-between">
            <span>Total: ${total.toFixed(2)}</span>
            <span>Tip: ${tipAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </main>
  );
}