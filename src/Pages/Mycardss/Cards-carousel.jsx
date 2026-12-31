import { useEffect, useRef } from "react";
import { Wifi } from "lucide-react";

const Cardscarousel = ({ cards, selected, onSelect, frozen }) => {
  // ---------------------------------------------------------------
  // DATA
  // the background of each card design, and whether it shows the gold chip
  // ---------------------------------------------------------------
  const looks = {
    dark: {
      bg: "bg-[linear-gradient(135deg,#050505,#1f1f1f)]",
      chip: true,
    },
    blue: {
      bg: "bg-[linear-gradient(135deg,#8a93d0,#6a75b9)]",
      chip: false,
    },
  };

  // ---------------------------------------------------------------
  // SWIPING (phones)
  // on a phone the cards sit in a row you swipe through, one at a time.
  // scroller = the row, cardRefs = each card, fromSwipe = "the change came from a swipe"
  // ---------------------------------------------------------------
  const scroller = useRef(null);
  const cardRefs = useRef([]);
  const fromSwipe = useRef(false);

  // while you swipe: find the card closest to the middle and make it the picked one
  const handleScroll = () => {
    const box = scroller.current;
    if (!box) return;

    const middle = box.scrollLeft + box.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const distance = Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });

    if (nearest !== selected) {
      fromSwipe.current = true;
      onSelect(nearest);
    }
  };

  // when a dot is tapped: slide that card into the middle.
  // (if the change came from a swipe the row is already there, so do nothing)
  useEffect(() => {
    if (fromSwipe.current) {
      fromSwipe.current = false;
      return;
    }
    const box = scroller.current;
    const card = cardRefs.current[selected];
    if (!box || !card) return;

    box.scrollTo({
      left: card.offsetLeft - (box.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [selected]);

  // ---------------------------------------------------------------
  // RENDER
  // sizes written in "cqw" are a hundredth of the card's own width, so the
  // writing and the spacing shrink together with the card on small screens
  // ---------------------------------------------------------------
  return (
    <section className="rounded-2xl bg-white px-3 pb-3 pt-3 shadow-sm sm:px-6 sm:pb-5 sm:pt-4">

      {/* the row of cards.
          phone: one card fills most of the width and you swipe (px-[9%] centres the first card)
          sm and up: the cards sit side by side, centred */}
      <div ref={scroller} onScroll={handleScroll} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto 
      overscroll-x-contain px-[9%] py-6 sm:gap-6 sm:px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards.map((c, i) => {
          const look = looks[c.look];
          const isSelected = i === selected;
          return (
            <button key={c.id} ref={(el) => { cardRefs.current[i] = el; }} type="button" onClick={() => onSelect(i)}
            aria-pressed={isSelected} aria-label={`Select ${c.name} ending in ${c.last4}`}
            className={`relative w-full max-w-[24rem] shrink-0 snap-center overflow-hidden rounded-2xl text-left 
            text-white aspect-[1.586/1] [container-type:inline-size] transition duration-300 sm:w-[calc(50%-0.75rem)] 
            ${look.bg} ${
                isSelected ? "shadow-lg" : "scale-[0.97] opacity-80"
              } ${i === 0 ? "sm:ml-auto" : ""} ${
                i === cards.length - 1 ? "sm:mr-auto" : ""
              } ${frozen ? "grayscale" : ""}`}
            >
              <div className="relative flex h-full flex-col justify-between p-[6cqw]">

                {/* top row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {look.chip && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br 
                      from-yellow-300 to-yellow-600 text-[#3b2a00] sm:h-7 sm:w-7">
                        <Wifi size={13} className="rotate-90" />
                      </span>
                    )}
                    <span className="text-sm text-[length:3.6cqw] text-white/85">
                      {c.name}
                    </span>
                  </div>

                  {look.chip ? (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border 
                    border-white/70 sm:h-7 sm:w-7">
                      <Wifi size={12} className="rotate-90" />
                    </span>
                  ) : (
                    <span className="text-[11px] text-white/80">
                      Contactless
                    </span>
                  )}
                </div>

                {/* number */}
                <p className="whitespace-nowrap text-base text-[length:5.6cqw] font-medium tracking-[0.3em]">
                  {c.first4} •••• •••• {c.last4}
                </p>

                {/* bottom row: holder + network */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className=" uppercase tracking-wider text-[length:2.4cqw] text-white/55">
                      Card holder
                    </p>
                    <p className="text-sm text-[length:3.6cqw] font-semibold uppercase">
                      {c.holder}
                    </p>
                  </div>
                  <span className="text-xl text-[length:5.4cqw] font-extrabold italic tracking-tight">
                    VISA
                  </span>
                </div>
              </div>

              {/* shown over the card while "Freeze Card" is switched on */}
              {frozen && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-sm 
                text-[length:4cqw] font-semibold">
                  Card frozen
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* dots: the long one is the card you picked (each has a bigger area to tap on a phone) */}
      <div className="flex justify-center">
        {cards.map((c, i) => (
          <button key={c.id} type="button" onClick={() => onSelect(i)} aria-label={`Show card ${i + 1}`}
          aria-current={i === selected} className="flex h-6 items-center px-1">
            <span className={`block h-1.5 rounded-full transition-all ${
            i === selected ? "w-5 bg-gray-800" : "w-1.5 bg-gray-300"}`} />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Cardscarousel;