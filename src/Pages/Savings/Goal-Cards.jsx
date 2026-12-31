import { Car, OctagonAlert, Umbrella, Ellipsis } from "lucide-react";

const Goalcards = () => {
  // ---------------------------------------------------------------
  // DATA
  // saved / target are numbers: the % and the bar are worked out from them
  // ---------------------------------------------------------------
  const goals = [
    {
      id: 1,
      name: "New Car Fund",
      target: 20000,
      saved: 15000,
      date: "Dec 2024",
      icon: <Car size={18} />,
      iconBg: "bg-blue-50",
      iconText: "text-blue-600",
    },
    {
      id: 2,
      name: "Emergency Fund",
      target: 10000,
      saved: 8500,
      date: "Ongoing",
      icon: <OctagonAlert size={18} />,
      iconBg: "bg-red-50",
      iconText: "text-red-500",
    },
    {
      id: 3,
      name: "Summer Vacation",
      target: 5000,
      saved: 1200,
      date: "Jun 2024",
      icon: <Umbrella size={18} />,
      iconBg: "bg-amber-50",
      iconText: "text-amber-500",
    },
  ];

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  // 15000 -> "$15,000"
  const money = (n) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {goals.map((g) => {
        const percent = Math.min(100, Math.round((g.saved / g.target) * 100));
        return (
          <article key={g.id} className="rounded-2xl bg-white p-5 shadow-sm">

            {/* icon + menu */}
            <div className="flex items-start justify-between">
              <span className={`cursor-pointer flex h-10 w-10 items-center justify-center rounded-xl 
              ${g.iconBg} ${g.iconText}`}>
                {g.icon}
              </span>
              <button type="button" aria-label={`Options for ${g.name}`} className="rounded-md p-1 text-gray-400 
              transition hover:bg-gray-100 hover:text-gray-700 cursor-pointer">
                <Ellipsis size={16} />
              </button>
            </div>

            {/* name + target date */}
            <h2 className="mt-4 text-base font-bold text-gray-900">
              {g.name}
            </h2>
            <p className="text-[11px] text-gray-500">
              Target Date: {g.date}
            </p>

            {/* saved / target + percent */}
            <div className="mt-5 flex items-end justify-between">
              <p>
                <span className="text-xl font-bold text-gray-900">
                  {money(g.saved)}
                </span>
                <span className="text-[11px] text-gray-400">
                  {" "}
                  / {money(g.target)}
                </span>
              </p>
              <span className="text-xs font-bold text-[#0F4D3F]">
                {percent}%
              </span>
            </div>

            {/* progress bar */}
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100" role="progressbar"
            aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${g.name} progress`}>
              <div className="h-full rounded-full bg-[#E4FF4D] transition-all duration-500"
              style={{ width: `${percent}%` }}/>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default Goalcards;