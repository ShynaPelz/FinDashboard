import { RefreshCw, Download } from "lucide-react";

const Transactionsheader = ({ onExport }) => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const title = "Transactions";
  const spending = { month: "December", amount: "$3,450.20" };

  return (
    <div id="Transactions" className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {title}
        </h1>
        <p className="mt-1 text-xs text-gray-500">
          Total spending for {spending.month}:{" "}
          <span className="font-bold text-gray-900">
            {spending.amount}
          </span>
        </p>
      </div>

      <div className="flex gap-3">
        <button type="button" className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 
        py-2 text-xs font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 active:scale-95 cursor-pointer">
          <RefreshCw size={14} />
          Manage Recurring
        </button>
        <button type="button" onClick={onExport} className="flex items-center gap-2 rounded-xl border border-gray-200
        bg-white px-3.5 py-2 text-xs font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 
        active:scale-95 cursor-pointer">
          <Download size={14} />
          Export CSV
        </button>
      </div>
    </div>
  );
};

export default Transactionsheader;