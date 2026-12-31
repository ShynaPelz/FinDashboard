import { useState } from "react";
import { Copy, Check, Eye, EyeOff, Wallet } from "lucide-react";

const Cardsdetails = ({ card }) => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const billing = {
    street: "1245 Market Street, Suite 400",
    city: "San Francisco, CA 94103",
  };

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [showCvv, setShowCvv] = useState(false);
  const [copied, setCopied] = useState(false);

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  // copies the full card number, then shows a tick for 1.5 seconds
  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(card.number.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // the browser blocked clipboard access: nothing to do
    }
  };

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const label = "text-[10px] font-semibold uppercase tracking-wider text-gray-400";
  const value = "mt-1 text-sm font-semibold text-gray-900";
  // p-1.5 = a bigger area to tap with a finger
  const iconBtn =
    "rounded-md p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 cursor-pointer";

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">

      {/* title row */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-900">
          Card Details
        </h2>
        <button type="button" className="text-xs font-semibold text-[#0F4D3F] transition hover:underline">
          Edit Info
        </button>
      </div>

      <div className="mt-5 space-y-5">

        {/* card number + copy */}
        <div>
          <p className={label}>
            Card Number
          </p>
          <div className="flex items-center justify-between gap-2 tracking-[0.15em] sm:tracking-[0.25em]">
            <p className={`${value} min-w-0`}>
              {card.first4} •••• •••• {card.last4}
            </p>
            <button type="button" onClick={copyNumber} aria-label="Copy card number" className={`shrink-0 ${iconBtn}`}>
              {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* expiry + cvv */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className={label}>
              Expiry Date
            </p>
            <p className={value}>
              {card.expires}
            </p>
          </div>
          <div>
            <p className={label}>
              CVV
            </p>
            <div className="flex items-center gap-1">
              <p className={value}>
                {showCvv ? card.cvv : "•••"}
              </p>
              <button type="button" onClick={() => setShowCvv((prev) => !prev)}
              aria-label={showCvv ? "Hide CVV" : "Show CVV"} className={`mt-1 ${iconBtn}`}>
                {showCvv ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
        </div>

        {/* billing address + change */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className={label}>
              Billing Address
            </p>
            <address className="mt-1 text-xs not-italic font-medium leading-relaxed text-black">
              {billing.street}
              <br />
              {billing.city}
            </address>
          </div>
          <button type="button" className="shrink-0 text-xs font-semibold text-[#0F4D3F] transition hover:underline 
          cursor-pointer">
            Change
          </button>
        </div>
      </div>

      {/* apple wallet */}
      <button type="button" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border 
      border-dashed border-gray-300 py-3 text-xs font-medium text-gray-700 transition hover:bg-gray-50 
      active:scale-[0.99] cursor-pointer">
        <Wallet size={14} />
        Add to Apple Wallet
      </button>
    </section>
  );
};

export default Cardsdetails;