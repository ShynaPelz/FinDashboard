import { Plus } from "lucide-react";

const MyCards = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const cards = [
    {
      id: 1,
      type: "Debit",
      last4: "4289",
      holder: "Alex Johnson",
      expires: "09/26",
      network: "VISA",
    },
  ];

  // the hidden part of the number: three groups of four asterisks
  const hiddenGroups = ["****", "****", "****"];

  // ---------------------------------------------------------------
  // RENDER
  // sizes written in "cqw" are a hundredth of the card's own width, so the number,
  // the padding and the watermark shrink together with the card on a small phone
  // ---------------------------------------------------------------
  return (
    <section className="w-full">

      {/* title row */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          My Cards
        </h2>
        <button type="button" aria-label="Add new card" className="rounded-md p-1 text-gray-500 transition 
        hover:bg-gray-100 hover:text-gray-900 cursor-pointer">
          <Plus size={20} />
        </button>
      </div>

      {/* cards: full width up to 21.25rem (the old fixed w-85), centred */}
      <div className="mx-auto mt-7 mb-4 w-full max-w-[21.25rem]">
        {cards.map((card) => (
          <article key={card.id} className="bankcard relative w-full overflow-hidden rounded-[20px] text-white 
          shadow-lg ring-1 ring-white/10">

            {/* dot texture */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 dotTexture" />

            {/* faint network name sitting behind the expiry date */}
            <span aria-hidden="true" className="pointer-events-none absolute bottom-5 right-6 select-none font-serif 
            text-3xl font-bold italic tracking-tight text-white/15 cardWatermark">
              {card.network}
            </span>

            <div className="cardpadding relative flex h-full flex-col justify-between">

              {/* top row: card type + contactless */}
              <div className="flex items-start justify-between">
                <span className="text-sm tracking-wide text-white/70">
                  {card.type}
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80">
                  {/* contactless symbol */}
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"
                  strokeLinecap="round" aria-hidden="true">
                    <path d="M7 9.5a3.5 3.5 0 0 1 0 5" />
                    <path d="M10.5 7.5a6.5 6.5 0 0 1 0 9" />
                    <path d="M14 5.5a9.5 9.5 0 0 1 0 13" />
                    <path d="M17.5 3.5a12.5 12.5 0 0 1 0 17" />
                  </svg>
                </span>
              </div>

              {/* chip */}
              <div className="h-7 w-10 rounded-lg chipStyle" />

              {/* number: hidden groups, then the last four digits bigger.
                  the gaps are in "em", so they grow and shrink with the number's text size */}
              <div className="cardfontsize flex items-center whitespace-nowrap text-xl">
                {hiddenGroups.map((group, i) => (
                  <span key={i} className="font-light tracking-[0.22em]">
                    {group}
                  </span>
                ))}
                <span className="ml-[0.8em] font-medium tracking-[0.14em]">
                  {card.last4}
                </span>
              </div>

              {/* bottom row: holder + expiry */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    Card holder
                  </p>
                  <p className="text-[15px] font-medium uppercase tracking-wide">
                    {card.holder}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    Expires
                  </p>
                  <p className="text-[15px] font-medium tracking-wide">
                    {card.expires}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MyCards;