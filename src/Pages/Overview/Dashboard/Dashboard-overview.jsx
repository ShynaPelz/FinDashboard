import { ArrowRight, TrendingUp } from "lucide-react";

// Pages/Overview.jsx
const Dashboardoverview = () => {
  return (
    // no grid here any more: the two columns now live in Overview (index.jsx)
    <section id="overview" className="space-y-4 sm:space-y-6">
      <div className="flex items-start justify-between gap-3">
        <h1 className="md:text-xl font-bold">
          Dashboard <br className="md:hidden" />
          Overview
        </h1>
        <p className="text-right text-xs text-gray-500">
          Last updated: Today, 10:43 AM
        </p>
      </div>

      {/* gap-3 + min-w-0 + shrink-0: on a narrow phone the text wraps and the button keeps its size */}
      <div className="flex items-center justify-between gap-3 bg-white border border-gray-100 rounded-2xl py-5 px-4
      sm:px-5">
        <div className="flex min-w-0 flex-col">
          <p className="text-xs text-gray-500">
            Total Balance
          </p>
          {/* a <p>, not a second <h1>: a page should only have one h1 */}
          <p className="text-xl md:text-3xl font-bold">
            $42,593.00
          </p>
          <div className="flex items-center gap-1 pt-1">
            <TrendingUp size={11} className="shrink-0 text-green-600" />
            <p className="text-xs md:text-[11px] text-green-500">
              +2.4% from last month
            </p>
          </div>
        </div>
        <div className="shrink-0 text-xs text-gray-500">
          <button type="button" className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4D3F] px-3 
          py-2 md:px-4 md:py-3 md:text-sm font-medium text-white shadow-md transition hover:bg-[#0B3D32] 
          active:scale-95 cursor-pointer">
            Send Money
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Dashboardoverview;