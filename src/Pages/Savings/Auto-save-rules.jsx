import { useState } from "react";
import { Coins, CalendarDays, Sparkles, Minus, Plus } from "lucide-react";

// ---------------------------------------------------------------
// HELPER
// 15000 -> "$15,000"    142.5 with decimals = 2 -> "$142.50"
// ---------------------------------------------------------------
const money = (n, decimals = 0) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// ---------------------------------------------------------------
// the on / off switch (dark green when on, grey when off)
// ---------------------------------------------------------------
const Switch = ({ on, onToggle, label, disabled = false }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onToggle}
  className={`relative h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer ${
      on ? "bg-[#0F4D3F]" : "bg-gray-200"
    }`}>
    <span className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
        on ? "translate-x-4" : "translate-x-0"
      }`} />
  </button>
);

const Autosaverules = ({ goals, onTransfer }) => {
  // ---------------------------------------------------------------
  // SETTINGS
  // ---------------------------------------------------------------
  const roundOptions = [1, 2, 5]; // "round up to the nearest $..."
  const EXAMPLE_PURCHASE = 4.3; // used for the "for example" line
  const AMOUNT_STEP = 50;
  const AMOUNT_MIN = 50;
  const AMOUNT_MAX = 2000;

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [rules, setRules] = useState({
    roundups: true,
    recurring: true,
    stash: false,
  });
  const [roundStep, setRoundStep] = useState(1);
  const [amount, setAmount] = useState(250);
  const [goalId, setGoalId] = useState(""); // "" = the first goal

  const toggleRule = (key) =>
    setRules((prev) => ({ ...prev, [key]: !prev[key] }));

  const changeAmount = (change) =>
    setAmount((prev) => Math.min(AMOUNT_MAX, Math.max(AMOUNT_MIN, prev + change)));

  // ---------------------------------------------------------------
  // DERIVED VALUES
  // ---------------------------------------------------------------
  // if the picked goal was deleted, fall back to the first one
  const goal = goals.find((g) => String(g.id) === goalId) ?? goals[0];

  // $4.30 rounded up to the nearest $1 = $5.00, so $0.70 is saved
  const spare =
    Math.ceil(EXAMPLE_PURCHASE / roundStep) * roundStep - EXAMPLE_PURCHASE;

  // the 1st of next month
  const now = new Date();
  const nextTransfer = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    1
  ).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const smallBtn =
    "flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white cursor-pointer text-gray-600 transition hover:bg-gray-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40";

  const rowIcon =
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-gray-600 shadow-sm";

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="text-base font-bold text-gray-900">
        Auto-Save Rules
      </h2>
      <p className="text-xs text-gray-500">
        Automate your savings habits
      </p>

      <ul className="mt-5 space-y-3">
        
        {/* ===== Round-ups ===== */}
        <li className="rounded-xl bg-gray-50 p-3">
          <div className="flex items-center gap-3">
            <span className={rowIcon}>
              <Coins size={14} />
            </span>
            <span className="flex-1">
              <span className="block text-xs font-bold text-gray-900">
                Round-ups
              </span>
              <span className="block text-[10px] text-gray-500">
                Save spare change
              </span>
            </span>
            <Switch on={rules.roundups} onToggle={() => toggleRule("roundups")} label="Round-ups"/>
          </div>

          {rules.roundups && (
            <div className="mt-3 space-y-2 border-t border-gray-200 pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-gray-500">
                  Round up to the nearest
                </span>
                <div className="flex rounded-full bg-white p-0.5 shadow-sm" role="group" 
                aria-label="Round up to the nearest">
                  {roundOptions.map((r) => (
                    <button key={r} type="button" onClick={() => setRoundStep(r)} aria-pressed={roundStep === r}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        roundStep === r
                          ? "bg-[#0F4D3F] text-white"
                          : "text-gray-600 hover:text-gray-900"
                      }`}>
                      {money(r)}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-gray-500">
                For example, a {money(EXAMPLE_PURCHASE, 2)} purchase saves{" "}
                <span className="font-semibold text-gray-700">
                  {money(spare, 2)}
                </span>.
              </p>
            </div>
          )}
        </li>

        {/* ===== Monthly Recurring ===== */}
        <li className="rounded-xl bg-gray-50 p-3">
          <div className="flex items-center gap-3">
            <span className={rowIcon}>
              <CalendarDays size={14} />
            </span>
            <span className="flex-1">
              <span className="block text-xs font-bold text-gray-900">
                Monthly Recurring
              </span>
              <span className="block text-[10px] text-gray-500">
                Fixed amount transfer
              </span>
            </span>
            <Switch on={rules.recurring} onToggle={() => toggleRule("recurring")} label="Monthly Recurring"/>
          </div>

          {rules.recurring && (
            <div className="mt-3 space-y-3 border-t border-gray-200 pt-3">

              {/* amount: - $250 + */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-gray-500">
                  Each month
                </span>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => changeAmount(-AMOUNT_STEP)} disabled={amount <= AMOUNT_MIN}
                  aria-label="Save less each month" className={smallBtn}>
                    <Minus size={12} />
                  </button>
                  <span className="min-w-[3.5rem] text-center text-xs font-bold text-gray-900">
                    {money(amount)}
                  </span>
                  <button type="button" onClick={() => changeAmount(AMOUNT_STEP)} disabled={amount >= AMOUNT_MAX}
                  aria-label="Save more each month" className={smallBtn}>
                    <Plus size={12} />
                  </button>
                </div>
              </div>

              {/* which goal gets the money */}
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="recurring-goal" className="text-[11px] text-gray-500">
                  Save into
                </label>
                {goal ? (
                  <select id="recurring-goal" value={String(goal.id)} onChange={(e) => setGoalId(e.target.value)}
                  className="max-w-[9rem] truncate rounded-lg border border-gray-200 bg-white px-2 py-1 
                  text-[11px] font-medium text-gray-800 outline-none focus:border-[#0F4D3F] cursor-pointer">
                    {goals.map((g) => (
                      <option key={g.id} value={String(g.id)}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="text-[11px] text-gray-400">
                    Create a goal first
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-gray-500">
                  Next transfer: {nextTransfer}
                </span>
                <button type="button" disabled={!goal} onClick={() => goal && onTransfer(goal.id, amount)}
                className="rounded-lg bg-[#0F4D3F] px-3 py-1.5 text-[11px] font-semibold text-white transition
                hover:bg-[#0B3D32] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
                  Transfer now
                </button>
              </div>
            </div>
          )}
        </li>

        {/* ===== Smart Stash (not available yet) ===== */}
        <li className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 opacity-50">
          <span className={rowIcon}>
            <Sparkles size={14} />
          </span>
          <span className="flex-1">
            <span className="block text-xs font-bold text-gray-900">
              Smart Stash
            </span>
            <span className="block text-[10px] text-gray-500">
              AI-powered saving
            </span>
          </span>
          <Switch on={rules.stash} onToggle={() => {}} label="Smart Stash (coming soon)" disabled />
        </li>
      </ul>
    </section>
  );
};

export default Autosaverules;