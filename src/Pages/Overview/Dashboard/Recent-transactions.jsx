import { ShoppingBag, Briefcase } from "lucide-react";

const Recenttransactions = () => {
  // ---------------------------------------------------------------
  // DATA
  // avatar = a letter OR an icon, with its own background / text colours
  // amount: negative = money out, positive = money in
  // ---------------------------------------------------------------
  const transactions = [
    {
      id: 1,
      name: "Netflix Subscription",
      avatar: { letter: "N", bg: "bg-red-100", text: "text-red-600" },
      category: "Services",
      pill: "bg-blue-100 text-blue-700",
      date: "Dec 4, 2026",
      amount: -15.99,
    },
    {
      id: 2,
      name: "Whole Foods Market",
      avatar: { icon: ShoppingBag, bg: "bg-teal-100", text: "text-teal-700" },
      category: "Shopping",
      pill: "bg-teal-100 text-teal-700",
      date: "Dec 2, 2026",
      amount: -142.5,
    },
    {
      id: 3,
      name: "Upwork Escrow",
      avatar: { icon: Briefcase, bg: "bg-green-100", text: "text-green-700" },
      category: "Income",
      pill: "bg-green-100 text-green-700",
      date: "Dec 1, 2026",
      amount: 2400,
    },
  ];

  const columns = ["Recipient", "Category", "Date", "Amount"];

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  // -15.99 -> "-$15.99"   2400 -> "+$2,400.00"
  const formatAmount = (n) => {
    const sign = n < 0 ? "-" : "+";
    const value = Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${sign}$${value}`;
  };

  // one grid used by the header row AND every data row, so columns line up
  // phone: two columns (name + amount). sm (640px) and up: four equal columns
  const rowGrid =
    "grid grid-cols-[1fr_auto] items-center gap-4 px-4 sm:grid-cols-4 sm:px-5";

  // ---------------------------------------------------------------
  // RENDER
  // the card now fills whatever width its column gives it (it used to be a fixed 42.1rem)
  // ---------------------------------------------------------------
  return (
    <div id="top" className="overflow-hidden mt-5 rounded-2xl bg-white shadow-sm">
      
      {/* title row */}
      <div className="flex items-center justify-between px-4 py-4 sm:px-5">
        <h2 className="text-base font-bold text-gray-900">
          Recent Transactions
        </h2>
        <a href="#top" className="text-xs font-semibold text-[#0F4D3F] transition hover:underline">
          View All
        </a>
      </div>

      {/* column headings (Category and Date are hidden on phones) */}
      <div className={`${rowGrid} bg-gray-50 py-2.5 text-xs text-gray-500`}>
        <span>
          {columns[0]}
        </span>
        <span className="hidden sm:block">
          {columns[1]}
        </span>
        <span className="hidden sm:block">
          {columns[2]}
        </span>
        <span className="text-right">
          {columns[3]}
        </span>
      </div>

      {/* rows */}
      <ul className="divide-y divide-gray-100">
        {transactions.map((t) => {
          const Icon = t.avatar.icon;
          return (
            <li key={t.id} className={`${rowGrid} py-4`}>

              {/* recipient (min-w-0 lets a long name wrap instead of pushing the amount away) */}
              <div className="flex min-w-0 items-center gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs 
                font-bold ${t.avatar.bg} ${t.avatar.text}`}>
                  {Icon ? <Icon size={14} /> : t.avatar.letter}
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-gray-900">
                    {t.name}
                  </span>

                  {/* the Date column is hidden on a phone, so the date goes under the name there */}
                  <span className="block text-[10px] text-gray-500 sm:hidden">
                    {t.date}
                  </span>
                </div>
              </div>

              {/* category pill */}
              <span className="hidden sm:block">
                <span className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-medium ${t.pill}`}>
                  {t.category}
                </span>
              </span>

              {/* date */}
              <span className="hidden text-xs text-gray-500 sm:block">
                {t.date}
              </span>

              {/* amount */}
              <span className={`whitespace-nowrap text-right text-xs font-bold ${t.amount < 0 ? "text-gray-900" : 
              "text-green-600"}`}>
                {formatAmount(t.amount)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Recenttransactions;