import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import Savingsbalance from "./Savings-balance";
import Goalcards from "./Goal-Cards";
import Savingsinsights from "./Savings-insights";
import Autosaverules from "./Auto-save-rules";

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

const Savings = () => {
  // ---------------------------------------------------------------
  // DATA
  // kind = which icon + colours the goal uses (see Goal-kinds.js)
  // ---------------------------------------------------------------
  const initialGoals = [
    { id: 1, name: "New Car Fund", target: 20000, saved: 15000, date: "Dec 2024", kind: "car" },
    { id: 2, name: "Emergency Fund", target: 10000, saved: 8500, date: "Ongoing", kind: "emergency" },
    { id: 3, name: "Summer Vacation", target: 5000, saved: 1200, date: "Jun 2024", kind: "vacation" },
  ];

  // ---------------------------------------------------------------
  // STATE (shared by every section on this page)
  // dialog = null (closed) or { mode: "create" | "add" | "withdraw" | "delete", goalId }
  // ---------------------------------------------------------------
  const [goals, setGoals] = useState(initialGoals);
  const [balance, setBalance] = useState(68450);
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(""); // the little message at the bottom

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  // shows a message for a few seconds
  const timer = useRef(null);
  const say = (message) => {
    clearTimeout(timer.current);
    setNotice(message);
    timer.current = setTimeout(() => setNotice(""), 3500);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const openDialog = (mode, goalId = null) => setDialog({ mode, goalId });
  const closeDialog = () => setDialog(null);

  const createGoal = (goal) => {
    setGoals((prev) => [...prev, { id: Date.now(), saved: 0, ...goal }]);
    say(`Goal "${goal.name}" created`);
  };

  // puts money into a goal ("add") or takes it back out ("withdraw")
  const moveFunds = (goalId, amount, mode) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;

    const value = mode === "withdraw" ? Math.min(amount, goal.saved) : amount;
    const change = mode === "withdraw" ? -value : value;
    const round = (n) => Math.round(n * 100) / 100;

    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, saved: round(g.saved + change) } : g
      )
    );
    setBalance((prev) => round(prev + change));
    say(
      mode === "withdraw"
        ? `Withdrew ${money(value, 2)} from ${goal.name}`
        : `Added ${money(value, 2)} to ${goal.name}`
    );
  };

  const deleteGoal = (goalId) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
    say(`"${goal.name}" deleted. Its savings stay in your balance`);
  };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <div className="space-y-6 pb-6">

      {/* title row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-lg md:text-2xl font-bold text-gray-900">
          Savings &amp; Goals
        </h1>
        <button type="button" onClick={() => openDialog("create")}
        className="flex items-center gap-2 rounded-full bg-black px-3 md:px-5 py-3 text-xs font-semibold text-white 
        shadow-sm transition hover:bg-gray-800 active:scale-95 cursor-pointer">
          <Plus size={14} strokeWidth={2.5} />
          Create New Goal
        </button>
      </div>

      <Savingsbalance balance={balance} />
      <Goalcards goals={goals} onAction={openDialog} dialog={dialog} onClose={closeDialog} onCreate={createGoal}
      onMove={moveFunds} onDelete={deleteGoal}/>

      {/* flex row: chart on the left (twice as wide), auto-save rules beside it.
          below the md breakpoint they stack, one under the other */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="min-w-0 md:flex-[2]">
          <Savingsinsights balance={balance} />
        </div>
        <div className="md:min-w-[17rem] md:flex-1">
          <Autosaverules goals={goals} onTransfer={(goalId, amount) => moveFunds(goalId, amount, "add")}/>
        </div>
      </div>

      {/* the message at the bottom (read out by screen readers too) */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center 
      px-4">
        {notice && (
          <p className="rounded-full bg-[#00190C] px-4 py-2.5 text-xs font-medium text-white shadow-lg">
            {notice}
          </p>
        )}
      </div>
    </div>
  );
};

export default Savings;