import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CreditCard, LayoutGrid, Settings, Menu, X } from "lucide-react";
import { Plus, SquareArrowOutUpRight } from "lucide-react";


const Sidebar = () => {

  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const help = {
    label: "Help Center",
    title: "Need help?",
    href: "#help",
  };

  // ---------------------------------------------------------------
  // STATE
  // open = is the side menu showing on a phone? (on a laptop it is always showing)
  // ---------------------------------------------------------------
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpen = useRef(false);

  const closeMenu = () => setOpen(false);

  // Escape closes the menu
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // keyboard focus: into the menu when it opens, back to the hamburger when it closes
  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
    else if (wasOpen.current) menuButtonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const handleNewTransfer = () => {
    console.log("New transfer clicked"); // open your transfer modal / page here
    closeMenu();
  };

  // ---------------------------------------------------------------
  // ACTIVE LINK STYLES
  // NavLink tells us (isActive) whether its page is the one open right now
  // ---------------------------------------------------------------
  const { pathname } = useLocation();

  const linkBase = "flex items-center space-x-3 rounded-xl px-3 py-2.5 transition";
  const linkActive = "bg-white/10 text-white ring-1 ring-white/10"; // the highlighted pill
  const linkIdle = "text-gray-300 hover:bg-white/5 hover:text-white";

  const linkClass = ({ isActive }) =>
    `${linkBase} ${isActive ? linkActive : linkIdle}`;

  // Overview is also the home page, so it lights up on "/" and on "/overview"
  const overviewClass = ({ isActive }) =>
    linkClass({ isActive: isActive || pathname === "/" });

    return ( 
        <>
        {/* ===== hamburger button: only on phones and small tablets (hidden from lg up) ===== */}
        <button ref={menuButtonRef} type="button" onClick={() => setOpen(true)} aria-label="Open menu"
        aria-expanded={open} aria-controls="side-menu" className="fixed left-3 top-2.5 z-30 flex h-10 w-10 items-center 
        justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition 
        hover:bg-gray-50 active:scale-95 lg:hidden">
          <Menu size={20} />
        </button>

        {/* ===== dark layer behind the menu: tap it to close ===== */}
        {open && (
          <div onClick={closeMenu} aria-hidden="true" className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
        )}

        {/* ===== the side menu =====
            phone: slides in from the left over the page
            laptop (lg and up): sits in the page like before */}
        <aside id="side-menu" className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto py-4 px-6 bg-[#00190C] flex
        flex-col transition-[transform,visibility] duration-300 lg:visible lg:static lg:w-auto lg:translate-x-0 
        lg:overflow-visible ${ open ? "visible translate-x-0" : "invisible -translate-x-full" }`}>

            {/* close button (phone only) */}
            <button ref={closeButtonRef} type="button" onClick={closeMenu} aria-label="Close menu"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-gray-300 transition hover:bg-white/10 
            hover:text-white lg:hidden">
              <X size={18} />
            </button>

            <Link to="/" onClick={closeMenu} className="flex justify-start items-start lg:justify-center 
            lg:items-center space-x-2">
                <img src="/Home-icon.png" alt="icon" className="w-6 lg:w-8" />
                <h1 className="text-md text-white font-semibold">
                    FinDashboard
                </h1>
            </Link>

            <div className="pt-22 md:pt-15 space-y-2 w-full">
                <NavLink to="/overview" onClick={closeMenu} className={overviewClass}>
                    <LayoutGrid />
                    <span>
                      Overview
                    </span>
                </NavLink>

                <NavLink to="/transactions" onClick={closeMenu} className={linkClass}>
                    <img src="/Transaction-icon.png" alt="icon" className="w-6" />
                    <span>
                      Transactions
                    </span>
                </NavLink>

                <NavLink to="/Mycardss" onClick={closeMenu} className={linkClass}>
                    <CreditCard />
                    <span>
                      Cards
                    </span>
                </NavLink>

                <NavLink to="/Savings" onClick={closeMenu} className={linkClass}>
                    <img src="/Savings-icon.png" alt="icon" className="w-7" />
                    <span>
                      Savings
                    </span>
                </NavLink>

                <NavLink to="/settings" onClick={closeMenu} className={linkClass}>
                    <Settings />
                    <span>
                      Settings
                    </span>
                </NavLink>
            </div>

            <div className="pt-48 md:pt-20 space-y-3">
            
              {/* help box */}
              <a href={help.href} onClick={closeMenu} className="flex items-center justify-between rounded-3xl border 
              border-[#192F23] bg-[#0D2418] px-4 py-4 transition hover:bg-[#12291D]">
                <span>
                  <span className="block text-[11px] text-gray-400">
                    {help.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-white">
                    {help.title}
                  </span>
                </span>
                <SquareArrowOutUpRight size={14} className="text-gray-300" />
              </a>

              {/* new transfer button */}
              <button type="button" onClick={handleNewTransfer} className="flex w-full items-center justify-center gap-2 
              rounded-full bg-[#E7FF5C] cursor-pointer py-3 text-sm font-semibold text-[#00190C] transition 
              hover:brightness-95 active:scale-95">
                <Plus size={16} strokeWidth={2.5} />
                New Transfer
              </button>

            </div>

        </aside>
        </>
     );
}
 
export default Sidebar;