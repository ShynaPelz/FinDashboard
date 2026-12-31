const Upcomingpayments = () => {
  // ---------------------------------------------------------------
  // DATA
  // highlight: true = the lime row (the next payment due)
  // ---------------------------------------------------------------
  const label = { title: "Upcoming Payments", period: "Next 3 days" };

  const payments = [
    {
      id: 1,
      name: "House Rent",
      note: "Automatic transfer",
      month: "Oct",
      day: "31",
      amount: 1850,
      highlight: true,
    },
    {
      id: 2,
      name: "Adobe Creative",
      note: "Subscription",
      month: "Nov",
      day: "01",
      amount: 54.99,
      highlight: false,
    },
  ];

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  // 1850 -> "$1,850"    54.99 -> "$54.99"
  const money = (n) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    });

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">

      {/* title row */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-900">
          {label.title}
        </h2>
        <span className="rounded-lg border border-[#E9F7A6] bg-[#F7FFD6] px-2.5 py-1 text-xs font-medium 
        text-green-800">
          {label.period}
        </span>
      </div>

      {/* rows */}
      <ul className="space-y-1">
        {payments.map((p) => (
          <li key={p.id} className={`flex items-center gap-3 px-2 py-2 ${
            p.highlight
              ? "rounded-[20px] border border-l-4 border-[#E9F7A6] border-l-[#E4FF4D] bg-[#F3F6F1]"
              : ""
            }`}>

            {/* date badge */}
            <span className={`flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-xl leading-none ${
                p.highlight
                  ? "bg-[#E4FF4D] text-gray-900"
                  : "bg-gray-100 text-gray-500"
              }`}>
              <span className={`text-[9px] font-bold uppercase tracking-wide ${
                  p.highlight ? "text-[#0F4D3F]" : ""
                }`}>
                {p.month}
              </span>
              <span className="mt-0.5 text-md font-bold">
                {p.day}
              </span>
            </span>

            {/* name + amount on the first line, note underneath */}
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[13px] text-gray-900 ${
                    p.highlight ? "font-bold" : "font-medium"
                  }`}>
                  {p.name}
                </span>
                <span className={`text-[13px] ${
                    p.highlight
                      ? "font-bold text-[#0F4D3F]"
                      : "font-medium text-gray-500"
                  }`}>
                  {money(p.amount)}
                </span>
              </div>
              <p className={`text-[11px] ${
                  p.highlight ? "text-gray-500" : "text-gray-400"
                }`}>
                {p.note}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Upcomingpayments;