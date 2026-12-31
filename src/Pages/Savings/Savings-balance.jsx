import { Wallet, TrendingUp } from "lucide-react";

const Savingsbalance = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const balance = { label: "Total Savings Balance", amount: "$68,450.00" };
  const interest = { label: "Interest earned (Dec)", amount: "+$142.50" };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <div>
        <p className="flex items-center gap-1.5 text-xs text-gray-500">
          <Wallet size={13} className="text-gray-400" />
          {balance.label}
        </p>
        <p className="mt-1 text-xl md:text-3xl font-bold text-gray-900">
          {balance.amount}
        </p>
      </div>

      {/* interest earned this month */}
      <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E4FF4D]/20 text-[#00190C]">
          <TrendingUp size={16} />
        </span>
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-500">
            {interest.label}
          </p>
          <p className="text-base font-bold text-[#105852]">
            {interest.amount}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Savingsbalance;