import { Search, Calendar, Tag, ListFilter, ChevronDown } from "lucide-react";

const Transactionfilters = ({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
}) => {

  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const dateRange = "Dec 1 - Dec 31, 2026";

  // value must match the category / status written on each transaction
  const categories = [
    { value: "all", label: "All Categories" },
    { value: "Shopping", label: "Shopping" },
    { value: "Services", label: "Services" },
    { value: "Food", label: "Food" },
    { value: "Entertainment", label: "Entertainment" },
  ];

  const statuses = [
    { value: "all", label: "Status" },
    { value: "Completed", label: "Completed" },
    { value: "Pending", label: "Pending" },
  ];

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const pill =
    "relative flex items-center rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 transition hover:bg-gray-50";

  // w-full: the dropdown fills its box (the box is half the row on a phone)
  const select =
    "w-full cursor-pointer appearance-none bg-transparent py-2.5 pl-9 pr-8 outline-none";

  // ---------------------------------------------------------------
  // RENDER
  // phone: search on top, then the date on its own row, then category + status side by side
  // xl (1280px) and up: everything on one row, search on the left, filters on the right
  // (below that the sidebar leaves too little room, so the filters sit under the search)
  // ---------------------------------------------------------------
  return (
    <section className="rounded-xl bg-white mt-5 p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">

        {/* search (onSubmit stops Enter from reloading the page) */}
        <form onSubmit={(e) => e.preventDefault()} className="w-full xl:w-72">
          <label className="relative block">
            <Search size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 
            text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or category" aria-label="Search transactions" className="w-full rounded-full 
            bg-gray-100 py-2.5 pl-9 pr-4 text-xs text-gray-800 outline-none placeholder:text-gray-400 
            focus:ring-2 focus:ring-[#0F4D3F]/30" />
          </label>
        </form>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">

          {/* date range (display only for now) */}
          <button type="button" className={`${pill} col-span-2 gap-2 px-3.5 py-2.5 cursor-pointer sm:col-span-1`}>
            <Calendar size={14} className="text-gray-500" />
            {dateRange}
            <ChevronDown size={14} className="ml-auto text-gray-400 sm:ml-0" />
          </button>

          {/* category */}
          <label className={pill}>
            <Tag size={14} className="pointer-events-none absolute left-3.5 text-gray-500" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category"
            className={select}>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 text-gray-400" />
          </label>

          {/* status */}
          <label className={pill}>
            <ListFilter size={14} className="pointer-events-none absolute left-3.5 text-gray-500" />
            <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status"
            className={select}>
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 text-gray-400" />
          </label>
        </div>
      </div>
    </section>
  );
};

export default Transactionfilters;