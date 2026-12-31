import { useState } from "react";
import { TrendingUp } from "lucide-react";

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

const Savingsinsights = ({ balance }) => {
  // ---------------------------------------------------------------
  // DATA
  // the balance at the end of each month. The last month is always your
  // live balance, so adding or withdrawing money moves the line.
  // (13 months: the first one is only used to work out the change)
  // ---------------------------------------------------------------
  const history = [
    { month: "Jan", value: 40200 },
    { month: "Feb", value: 42100 },
    { month: "Mar", value: 44800 },
    { month: "Apr", value: 46300 },
    { month: "May", value: 49900 },
    { month: "Jun", value: 53200 },
    { month: "Jul", value: 60844 },
    { month: "Aug", value: 56760 },
    { month: "Sep", value: 58500 },
    { month: "Oct", value: 57800 },
    { month: "Nov", value: 64100 },
    { month: "Dec", value: 65800 },
    { month: "Jan", value: 68450 },
  ];

  const ranges = [3, 6, 12]; // how many months you can look at

  // ---------------------------------------------------------------
  // STATE
  // range = months shown, active = the dot you are pointing at (null = none)
  // ---------------------------------------------------------------
  const [range, setRange] = useState(6);
  const [active, setActive] = useState(null);

  // ---------------------------------------------------------------
  // CHART MATHS
  // the chart is drawn on a 600 x 215 canvas that scales to fit the card
  // ---------------------------------------------------------------
  const W = 600;
  const H = 215;
  const padX = 16; // space at the left and right so the end dots are not cut off
  const top = 20;
  const bottom = 170;

  // swap the last month for the live balance
  const series = history.map((h, i) =>
    i === history.length - 1 ? { ...h, value: balance } : h
  );

  const startIndex = series.length - range;
  const visible = series.slice(startIndex);

  // the lowest value sits about a third of the way up, not on the floor
  const values = visible.map((d) => d.value);
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  const floor = lowest - ((highest - lowest) || 1) * 0.5;

  const points = visible.map((d, i) => ({
    ...d,
    x: padX + (i * (W - padX * 2)) / (visible.length - 1),
    y: bottom - ((d.value - floor) / (highest - floor)) * (bottom - top),
    // how much it moved since the month before
    change: d.value - series[startIndex + i - 1].value,
  }));

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const last = points[points.length - 1];
  const area = `${line} L${last.x.toFixed(1)},${bottom} L${points[0].x.toFixed(1)},${bottom} Z`;

  const gridLines = [0, 1, 2, 3, 4].map((i) => top + (i * (bottom - top)) / 4);

  // growth versus the end of the period before this one
  const before = series[startIndex - 1].value;
  const growth = ((balance - before) / before) * 100;
  const growthText = `${growth >= 0 ? "+" : "-"}${Math.abs(growth).toFixed(1)}% vs last period`;

  const signed = (n) => `${n >= 0 ? "+" : "-"}${money(Math.abs(n))}`;

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  // find the month closest to the mouse / finger and show its details
  const handleMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W;
    let nearest = 0;
    points.forEach((p, i) => {
      if (Math.abs(p.x - x) < Math.abs(points[nearest].x - x)) nearest = i;
    });
    setActive(nearest);
  };

  const pick = (months) => {
    setRange(months);
    setActive(null);
  };

  const dot = active !== null ? points[active] : null;

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">

      {/* title row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-gray-900">
            Savings Insights
          </h2>
          <p className="text-xs text-gray-500">
            Growth over last {range} months
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">

          {/* 3M / 6M / 12M */}
          <div className="flex rounded-full bg-gray-100 p-0.5" role="group" aria-label="Time range">
            {ranges.map((r) => (
              <button key={r} type="button" onClick={() => pick(r)} aria-pressed={range === r}
              className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  range === r
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-800"
                }`}>
                {r}M
              </button>
            ))}
          </div>

          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
          growth >= 0 ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-600"
          }`}>
            <TrendingUp size={12} className={growth >= 0 ? "" : "rotate-90"} />
            {growthText}
          </span>
        </div>
      </div>

      {/* chart */}
      <div className="relative mt-4 cursor-pointer">
        <svg viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full touch-pan-y" role="group" aria-label={`Savings balance from ${money(points[0].value)}
        in ${points[0].month} to ${money(last.value)} in ${last.month}`} onPointerMove={handleMove}
        onPointerLeave={() => setActive(null)} >
          <defs>
            <linearGradient id="savings-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* guide lines */}
          {gridLines.map((y) => (
            <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="#EEF2F6" strokeWidth="1" />
          ))}

          {/* area under the line */}
          <path d={area} fill="url(#savings-area)" />

          {/* a dashed line down from the dot you are pointing at */}
          {dot && (
            <line x1={dot.x} x2={dot.x} y1={dot.y} y2={bottom} stroke="#14B8A6" strokeWidth="1.5" strokeDasharray="4 4"/>
          )}

          {/* the line */}
          <path d={line} fill="none" stroke="#14B8A6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>

          {/* a dot on each month (you can also Tab to them) */}
          {points.map((p, i) => (
            <circle key={`${p.month}-${i}`} cx={p.x} cy={p.y} r={active === i ? 9 : 6}
            fill={i === points.length - 1 || active === i ? "#14B8A6" : "#fff"} stroke="#14B8A6" strokeWidth="3"
            tabIndex={0} role="img" aria-label={`${p.month}: ${money(p.value)}`} onFocus={() => setActive(i)}
            onBlur={() => setActive(null)} className="outline-none transition-[r]" />
          ))}

          {/* month names */}
          {points.map((p, i) => (
            <text key={`label-${p.month}-${i}`} x={p.x} y={H - 8} textAnchor="middle" fontSize="11"
            fontWeight={active === i ? "700" : "400"} fill={active === i ? "#111827" : "#9CA3AF"}>
              {p.month}
            </text>
          ))}
        </svg>

        {/* the pop-up above the dot you are pointing at */}
        {dot && (
          <div className="pointer-events-none absolute rounded-lg bg-[#00190C] px-3 py-2 text-white shadow-lg"
            style={{
              left: `${Math.min(86, Math.max(14, (dot.x / W) * 100))}%`,
              top: `${(dot.y / H) * 100}%`,
              transform: "translate(-50%, calc(-100% - 16px))",
            }}>
            <p className="text-[10px] text-white/60">
              {dot.month}
            </p>
            <p className="text-sm font-bold">
              {money(dot.value)}
            </p>
            <p className={`text-[10px] font-semibold ${
                dot.change >= 0 ? "text-[#E4FF4D]" : "text-red-300"
              }`}>
              {signed(dot.change)} vs month before
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Savingsinsights;