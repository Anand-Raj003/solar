import React from 'react';

export default function SavingCalculator() {
  return (
    <main className="flex-grow pt-[calc(var(--header-height)+3rem)] pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Saving Calculator</h1>
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          <p className="text-slate-600 mb-6">Calculate your potential savings by switching to solar energy.</p>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="monthlyBill" className="block text-sm font-medium text-slate-700 mb-2">Average Monthly Electricity Bill (₹)</label>
              <input id="monthlyBill" type="number" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200" placeholder="e.g. 5000" />
            </div>
            
            <div>
              <label htmlFor="roofSpace" className="block text-sm font-medium text-slate-700 mb-2">Available Roof Space (sq. ft.)</label>
              <input id="roofSpace" type="number" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200" placeholder="e.g. 1000" />
            </div>

            <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary">
              Calculate Savings
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
