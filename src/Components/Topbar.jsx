import { useState } from "react";
import { Search, Bell, ChevronDown, X } from "lucide-react";

const Topbar = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const user = {
    name: "Alex Johnson",
    role: "Premium Member",
    avatar: "/Topbar-img.png", // put the profile photo in the public folder
  };

  const hasNotifications = true; // shows the red dot on the bell

  // ---------------------------------------------------------------
  // STATE
  // query = what is typed in the search box
  // searchOpen = on a phone, is the full-width search bar showing? (it starts as just an icon)
  // ---------------------------------------------------------------
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search for:", query); // run your search here
    setSearchOpen(false); // closes the phone search bar after searching
  };

  // Escape closes the phone search bar
  const handleKeyDown = (e) => {
    if (e.key === "Escape") setSearchOpen(false);
  };

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const searchInput =
    "w-full rounded-full border border-gray-100 bg-gray-50 py-2 pl-10 pr-4 text-xs text-gray-800 placeholder-gray-400 transition focus:border-gray-300 focus:outline-none";

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (

    // pl-16 on phones leaves room for the hamburger button (it lives in Sidebar.jsx)
    <header className="relative flex items-center justify-between gap-4 bg-white py-3 pl-16 pr-4 sm:pr-6 lg:pl-6">

      {/* search bar: from sm (640px) up */}
      <form onSubmit={handleSearch} className="relative hidden w-full max-w-xs sm:block">
        <Search size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Search transactions, cards..." aria-label="Search" className={searchInput} />
      </form>

      {/* phones: just a search icon */}
      <button type="button" onClick={() => setSearchOpen(true)} aria-label="Open search" className="flex h-9 w-9 
      items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 
      sm:hidden">
        <Search size={18} />
      </button>

      {/* right side: bell + profile */}
      <div className="flex items-center gap-5 sm:gap-10">

        {/* notification bell with red dot */}
        <button type="button" aria-label="Notifications" className="relative text-gray-500 transition 
        hover:text-gray-800 cursor-pointer">
          <Bell size={18} />
          {hasNotifications && (
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-red-500" />
          )}
        </button>

        {/* profile */}
        <button type="button" className="flex items-center gap-2 text-left cursor-pointer sm:gap-3">
          <span className="hidden sm:block">
            <span className="block text-xs font-bold text-gray-900">
              {user.name}
            </span>
            <span className="block text-[12px] text-gray-500">
              {user.role}
            </span>
          </span>
          <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
          <ChevronDown size={14} className="text-gray-400" />
        </button>
      </div>

      {/* phones: the search bar opens over the whole top bar (covers the hamburger too) */}
      {searchOpen && (
        <form onSubmit={handleSearch} className="absolute inset-0 z-[35] flex items-center gap-2 bg-white px-3 
        sm:hidden">
          <div className="relative flex-1">
            <Search size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDown}
            placeholder="Search transactions, cards..." aria-label="Search" className={searchInput} autoFocus />
          </div>

          <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 transition 
          hover:bg-gray-100 hover:text-gray-800">
            <X size={18} />
          </button>
        </form>
      )}
    </header>
  );
};

export default Topbar;