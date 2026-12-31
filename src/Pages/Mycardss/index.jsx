import { useState } from "react";
import { Plus } from "lucide-react";
import Cardscarousel from "./Cards-carousel";
import Cardfeatures from "./Card-features";
import Cardsdetails from "./Cards-details";
import Spendinglimits from "./Spending-limits";
import Securitysettings from "./Security-settings";

const Mycardss = () => {
  // ---------------------------------------------------------------
  // DATA
  // look = which card design to use (see Cards-carousel.jsx)
  // number / cvv are sample values for this demo
  // ---------------------------------------------------------------
  const cards = [
    {
      id: 1,
      name: "Premium Debit",
      look: "dark",
      first4: "4289",
      last4: "1824",
      number: "4289 5531 7720 1824",
      expires: "09/26",
      cvv: "421",
      holder: "Alex Johnson",
    },
    {
      id: 2,
      name: "Virtual Card",
      look: "blue",
      first4: "5521",
      last4: "0931",
      number: "5521 8840 1296 0931",
      expires: "12/26",
      cvv: "308",
      holder: "Alex Johnson",
    },
  ];

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [selected, setSelected] = useState(0); // which card is picked
  const [features, setFeatures] = useState({
    freeze: false,
    international: true,
    contactless: true,
  });

  const card = cards[selected];

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const toggleFeature = (key) =>
    setFeatures((prev) => ({ ...prev, [key]: !prev[key] }));

  // ---------------------------------------------------------------
  // RENDER
  // smaller gaps on phones (space-y-4), bigger from sm (640px) up (sm:space-y-6)
  // ---------------------------------------------------------------
  return (
    <div className="space-y-4 sm:space-y-6 pb-6">
      
      {/* title row */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
          My Cards
        </h1>
        <button type="button" className="flex items-center gap-2 rounded-full bg-black px-4 py-2.5 text-xs 
        font-semibold text-white shadow-sm transition hover:bg-gray-800 active:scale-95 cursor-pointer">
          <Plus size={14} strokeWidth={2.5} />
          Request New Card
        </button>
      </div>

      {/* card slider */}
      <Cardscarousel cards={cards} selected={selected} onSelect={setSelected} frozen={features.freeze} />

      {/* freeze / international / contactless switches */}
      <Cardfeatures features={features} onToggle={toggleFeature} />

      {/* details on the left, limits + security on the right (stacked below lg) */}
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-2">
          
          {/* key = start fresh (hide the CVV again) whenever you pick another card */}
          <Cardsdetails key={card.id} card={card} />
        </div>

        <div className="space-y-4 sm:space-y-6 lg:col-span-3">
          <Spendinglimits />
          <Securitysettings />
        </div>
      </div>
    </div>
  );
};

export default Mycardss;