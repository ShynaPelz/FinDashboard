import { useState } from "react";
import { PiggyBank, Plus, Minus } from "lucide-react";

const Savingsgoal = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const goal = {
    label: "Savings Goal",
    name: "New Car Fund",
    target: 20000,
    targetText: "Target: $20,000 by Dec 2024",
  };

  const spendingLabel = { title: "Weekly Spending", period: "This Week" };

  const SAVINGS_STEP = 500; // how much one click adds or removes from savings
  const SPEND_STEP = 20; // how much one click adds or removes from a day

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [saved, setSaved] = useState(15000); // 15,000 of 20,000 = 75%

  const [days, setDays] = useState([
    { day: "Mon", amount: 139.3 },
    { day: "Tue", amount: 201.2 },
    { day: "Wed", amount: 105.7 },
    { day: "Thu", amount: 257.9 },
    { day: "Fri", amount: 170.2 },
    { day: "Sat", amount: 152.2 },
    { day: "Sun", amount: 214.0 },
  ]);
  const [selected, setSelected] = useState(3); // the lime bar (Thursday)

  // ---------------------------------------------------------------
  // DERIVED VALUES (worked out from the state on every render)
  // ---------------------------------------------------------------
  const percent = Math.min(100, Math.round((saved / goal.target) * 100));
  const total = days.reduce((sum, d) => sum + d.amount, 0);
  const tallest = Math.max(...days.map((d) => d.amount), 1);

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  const money = (n, decimals = 0) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const changeSaved = (amount) =>
    setSaved((prev) => Math.min(goal.target, Math.max(0, prev + amount)));

  const changeDay = (amount) =>
    setDays((prev) =>
      prev.map((d, i) =>
        i === selected
          ? { ...d, amount: Math.max(0, Math.round((d.amount + amount) * 100) / 100) }
          : d
      )
    );

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const roundBtn =
    "flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-gray-600 cursor-pointer transition hover:bg-gray-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40";

  // ---------------------------------------------------------------
  // RENDER
  // one card per row on a phone, two side by side from sm (640px) up
  // ---------------------------------------------------------------
  return (
    <section className="grid gap-4 sm:gap-6 mt-5 sm:grid-cols-2">

      {/* ===== Savings goal card ===== */}
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-blue-500">
            <PiggyBank size={18} />
          </span>
          <span className="text-xl font-bold text-[#0F4D3F]">
            {percent}%
          </span>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          {goal.label}
        </p>
        <h3 className="text-lg font-bold text-gray-900">
          {goal.name}
        </h3>

        {/* progress bar: width follows the saved amount */}
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="progressFill h-full rounded-full bg-[#E7FF5C] transition-all duration-500" />
        </div>

        <p className="mt-2 text-[10px] text-gray-400">
          {goal.targetText}
        </p>

        {/* controls: add or remove savings */}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs font-medium text-gray-700">
            {money(saved)} saved
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => changeSaved(-SAVINGS_STEP)} disabled={saved <= 0} aria-label="Reduce 
            savings" className={roundBtn}>
              <Minus size={14} />
            </button>
            <button type="button" onClick={() => changeSaved(SAVINGS_STEP)} disabled={saved >= goal.target}
            aria-label="Increase savings" className={roundBtn}>
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ===== Weekly spending card ===== */}
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-gray-500">
              {spendingLabel.title}
            </p>
            <p className="mt-1 text-xl font-bold text-gray-900">
              {money(total, 2)}
            </p>
          </div>
          <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-600">
            {spendingLabel.period}
          </span>
        </div>

        {/* bars: gap-0 joins them together; click a bar to select it */}
        <div className="mt-2 flex h-24 items-end gap-0">
          {days.map((d, i) => (
            <button key={d.day} type="button" onClick={() => setSelected(i)} aria-label={`${d.day}: ${money(d.amount, 2)}`}
            className="flex h-full flex-1 items-end cursor-pointer">
              <span className={`spendBar ${
                      i === selected ? "bg-[#E7FF5C]" : "bg-gray-100 hover:bg-gray-200"
                    }`}
                    style={{ "--bar": (d.amount / tallest) * 100 }} />
            </button>
          ))}
        </div>

        {/* controls: raise or lower the selected day */}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs font-medium text-gray-700">
            {days[selected].day}: {money(days[selected].amount, 2)}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => changeDay(-SPEND_STEP)} disabled={days[selected].amount <= 0}
            aria-label="Reduce spending" className={roundBtn}>
              <Minus size={14} />
            </button>
            <button type="button" onClick={() => changeDay(SPEND_STEP)} aria-label="Increase spending"
            className={roundBtn}>
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Savingsgoal;