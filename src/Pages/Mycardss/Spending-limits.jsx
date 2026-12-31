import { useState } from "react";

const Spendinglimits = () => {

  // ---------------------------------------------------------------
  // DATA
  // max = the highest the limit can go, step = how much it moves at a time
  // ---------------------------------------------------------------
  const limits = [
    { id: "atm", label: "Daily ATM Withdrawal", max: 2000, step: 50 },
    { id: "purchase", label: "Daily Purchase Limit", max: 10000, step: 100 },
  ];

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [values, setValues] = useState({ atm: 500, purchase: 6500 });

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  // 6500 -> "$6,500"
  const money = (n) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const changeLimit = (id, value) =>
    setValues((prev) => ({ ...prev, [id]: Number(value) }));

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-sm font-bold text-gray-900">
        Spending Limits
      </h2>

      <div className="mt-5 space-y-6">
        {limits.map((l) => {
          const current = values[l.id];
          const percent = (current / l.max) * 100;
          return (
            <div key={l.id}>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                <span className="text-black">
                  {l.label}
                </span>
                <span className="whitespace-nowrap">
                  <span className="font-bold text-gray-900">
                    {money(current)}
                  </span>
                  <span className="text-gray-400">
                     / {money(l.max)}
                  </span>
                </span>
              </div>

              {/* slider: the real <input> is invisible and sits on top, so keyboard + touch still work.
                  h-8 = a taller area to drag with a finger */}
              <div className="relative mt-2 h-8">
                <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gray-100" />
                <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#E7FF5C] 
                w-[${percent}%]" />
                <input type="range" min={0} max={l.max} step={l.step} value={current}
                onChange={(e) => changeLimit(l.id, e.target.value)} aria-label={l.label}
                className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                <div className="sliderThumb pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 
                -translate-y-1/2 rounded-full border-2 border-white bg-[#E7FF5C] shadow-md peer-focus-visible:ring-2 
                peer-focus-visible:ring-[#0F4D3F]" style={{ "--percent": percent }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Spendinglimits;