import { Calendar, ArrowRight } from "lucide-react";

const Subscriptionsbanner = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const banner = {
    title: "Manage your subscriptions",
    label: "Monthly recurring costs:",
    amount: "$485.50",
  };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="flex items-center justify-between rounded-xl bg-white mt-5 px-5 py-3.5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-500">
          <Calendar size={16} />
        </span>
        <div>
          <p className="text-xs font-semibold text-gray-900">
            {banner.title}
          </p>
          <p className="text-[11px] text-gray-500">
            {banner.label}{" "}
            <span className="font-bold text-gray-900">
              {banner.amount}
            </span>
          </p>
        </div>
      </div>

      <a href="/Transactions" className="flex items-center gap-1.5 text-xs font-semibold text-[#105852] transition 
      hover:underline">
        View All
        <ArrowRight size={13} />
      </a>
    </section>
  );
};

export default Subscriptionsbanner;