import MyCards from "./My-Cards";
import Quickactions from "./Quick-Actions";
import Upcomingpayments from "./Upcoming-Payments";

const Cards = () => {
  return (
    // phone: one column.  md (768px, iPad Mini) and up: My Cards + Quick Actions side by side,
    // Upcoming Payments across the full width under them.  xl (1280px): back to one column,
    // because this is the narrow right-hand column of the dashboard there.
    // The gap between the sections now comes from here (they no longer have their own mt-7).
    <div className="grid gap-6 md:grid-cols-2 md:items-start xl:grid-cols-1 xl:gap-7">
      <MyCards />
      <Quickactions />
      <div className="md:col-span-2 xl:col-span-1">
        <Upcomingpayments />
      </div>
    </div>
  );
};

export default Cards;