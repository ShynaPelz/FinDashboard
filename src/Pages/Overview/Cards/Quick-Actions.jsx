import { useState } from "react";
import { Lock, Grid2x2, ChevronRight } from "lucide-react";

const Quickactions = () => {
  // ---------------------------------------------------------------
  // DATA
  // kind: "toggle" = shows a switch, "link" = shows a right arrow
  // icon: a component, or a ready-made element (used for the "123" badge)
  // ---------------------------------------------------------------
  const actions = [
    {
      id: "freeze",
      kind: "toggle",
      title: "Freeze Card",
      subtitle: "Temporarily disable",
      icon: <Lock size={16} />,
      iconBg: "bg-[#EFF6FF]",
      iconText: "text-blue-600",
    },
    {
      id: "pin",
      kind: "link",
      title: "Change PIN",
      subtitle: "Update security code",
      // small "123" badge instead of an icon
      icon: (
        <span className="rounded-[4px] border-[1.5px] border-purple-500 px-1 text-[7px] font-bold leading-[14px]">
          123
        </span>
      ),
      iconBg: "bg-gray-50",
      iconText: "text-purple-500",
    },
    {
      id: "limits",
      kind: "link",
      title: "Manage Limits",
      subtitle: "Daily spending cap",
      icon: <Grid2x2 size={16} />,
      iconBg: "bg-gray-100",
      iconText: "text-orange-500",
    },
  ];

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [frozen, setFrozen] = useState(false);

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const rowStyle =
    "flex w-full items-center gap-3 px-5 py-4 text-left";

  // the icon + title + subtitle part, shared by every row
  const renderLabel = (a) => (
    <>
      <span className={`flex h-11 w-9 shrink-0 items-center justify-center rounded-xl ${a.iconBg} ${a.iconText}`}>
        {a.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-gray-900">
          {a.title}
        </span>
        <span className="block text-xs text-gray-500">
          {a.subtitle}
        </span>
      </span>
    </>
  );

  // ---------------------------------------------------------------
  // RENDER
  // (no mt-7 here any more: Cards/index.jsx sets the gap between the sections)
  // ---------------------------------------------------------------
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">

      {/* title row */}
      <h2 className="border-b border-gray-100 px-5 py-4 text-sm font-bold text-gray-900">
        Quick Actions
      </h2>

      {/* rows */}
      <ul className="divide-y divide-gray-100">
        {actions.map((a) => (
          <li key={a.id}>
            {a.kind === "toggle" ? (
              // freeze card: a switch on the right
              <div className={rowStyle}>
                {renderLabel(a)}
                <button type="button" role="switch" aria-checked={frozen} aria-label="Freeze card"
                onClick={() => setFrozen((prev) => !prev)} className={`relative h-5 w-9 shrink-0 rounded-full 
                transition-colors cursor-pointer before:absolute before:-inset-2 before:content-[''] ${
                frozen ? "bg-[#0F4D3F]" : "bg-gray-200"}`}>
                  <span className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow 
                  transition-transform ${
                      frozen ? "translate-x-4" : "translate-x-0"
                  }`}/>
                </button>
              </div>
            ) : (
              // change pin / manage limits: a whole-row button with an arrow
              <button type="button" className={`${rowStyle} transition hover:bg-gray-50 cursor-pointer`}>
                {renderLabel(a)}
                <ChevronRight size={16} className="shrink-0 text-gray-400" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Quickactions;