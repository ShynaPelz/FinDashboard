import {
  ShoppingCart,
  ShoppingBag,
  Droplet,
  Zap,
  Wifi,
  Wallet,
  Utensils,
  Coffee,
  Ticket,
  Music,
  Gamepad2,
  Fuel,
  Car,
  Dumbbell,
  Cloud,
} from "lucide-react";

// ---------------------------------------------------------------
// KINDS
// each kind of transaction has its own icon + avatar colours
// ---------------------------------------------------------------
const teal = { bg: "bg-teal-50", text: "text-teal-600" };
const blue = { bg: "bg-blue-50", text: "text-blue-600" };
const green = { bg: "bg-green-50", text: "text-green-600" };
const orange = { bg: "bg-orange-50", text: "text-orange-500" };
const purple = { bg: "bg-purple-50", text: "text-purple-500" };

const kinds = {
  cart: { icon: ShoppingCart, ...teal },
  bag: { icon: ShoppingBag, ...teal },
  water: { icon: Droplet, ...blue },
  power: { icon: Zap, ...blue },
  wifi: { icon: Wifi, ...blue },
  fuel: { icon: Fuel, ...blue },
  car: { icon: Car, ...blue },
  gym: { icon: Dumbbell, ...blue },
  cloud: { icon: Cloud, ...blue },
  refund: { icon: Wallet, ...green },
  meal: { icon: Utensils, ...orange },
  coffee: { icon: Coffee, ...orange },
  movie: { icon: Ticket, ...purple },
  music: { icon: Music, ...purple },
  game: { icon: Gamepad2, ...purple },
};

// ---------------------------------------------------------------
// DATA (lives here, in the table file)
// [name, note, kind, date, category, status, amount]
// amount: negative = money out, positive = money in
// newest first. The money going out adds up to $3,450.20
// ---------------------------------------------------------------
const rows = [
  ["Apple Store", "Electronics & Gadgets", "cart", "Dec 24, 2026", "Shopping", "Completed", -2099],
  ["City Water Bill", "Monthly utility payment", "water", "Dec 23, 2026", "Services", "Completed", -45.2],
  ["Refund: Amazon", "Order #123456 Return", "refund", "Dec 21, 2026", "Shopping", "Completed", 89.5],
  ["Burger King", "Lunch with colleagues", "meal", "Dec 20, 2026", "Food", "Completed", -24.8],
  ["AMC Theatres", "Weekend Movie", "movie", "Dec 19, 2026", "Entertainment", "Pending", -32],
  ["Zara Fashion", "Clothing & Apparel", "bag", "Dec 18, 2026", "Shopping", "Completed", -89.9],
  ["Starbucks Coffee", "Daily Coffee", "coffee", "Dec 18, 2026", "Food", "Completed", -6.5],
  ["Shell Fuel Station", "Fuel top-up", "fuel", "Dec 18, 2026", "Services", "Completed", -42.3],
  ["Netflix", "Monthly subscription", "movie", "Dec 17, 2026", "Entertainment", "Pending", -15.99],
  ["Trader Joe's", "Weekly groceries", "cart", "Dec 17, 2026", "Shopping", "Completed", -63.45],
  ["Spotify", "Premium plan", "music", "Dec 16, 2026", "Entertainment", "Completed", -10.99],
  ["Chipotle", "Dinner", "meal", "Dec 16, 2026", "Food", "Completed", -14.75],
  ["Electric Company", "Monthly utility payment", "power", "Dec 15, 2026", "Services", "Completed", -68.2],
  ["Blue Bottle Coffee", "Morning coffee", "coffee", "Dec 15, 2026", "Food", "Completed", -5.5],
  ["Amazon", "Home supplies", "bag", "Dec 14, 2026", "Shopping", "Completed", -34.99],
  ["Uber", "Ride to the airport", "car", "Dec 14, 2026", "Services", "Completed", -27.4],
  ["Refund: Nike", "Order #118820 Return", "refund", "Dec 13, 2026", "Shopping", "Completed", 64.0],
  ["Domino's Pizza", "Friday night", "meal", "Dec 13, 2026", "Food", "Completed", -22.6],
  ["Steam", "Game purchase", "game", "Dec 12, 2026", "Entertainment", "Completed", -19.99],
  ["Whole Foods Market", "Weekly groceries", "cart", "Dec 12, 2026", "Shopping", "Completed", -48.15],
  ["Starbucks Coffee", "Daily Coffee", "coffee", "Dec 11, 2026", "Food", "Completed", -6.5],
  ["Internet Provider", "Monthly broadband", "wifi", "Dec 11, 2026", "Services", "Completed", -39.99],
  ["H&M", "Clothing & Apparel", "bag", "Dec 10, 2026", "Shopping", "Completed", -37.8],
  ["Subway", "Lunch", "meal", "Dec 10, 2026", "Food", "Completed", -9.25],
  ["Cinemark", "Movie night", "movie", "Dec 9, 2026", "Entertainment", "Completed", -28.0],
  ["Target", "Household items", "cart", "Dec 9, 2026", "Shopping", "Completed", -41.3],
  ["Uber Eats", "Dinner delivery", "meal", "Dec 8, 2026", "Food", "Completed", -26.9],
  ["Mobile Plan", "Monthly phone bill", "wifi", "Dec 8, 2026", "Services", "Completed", -25.0],
  ["Starbucks Coffee", "Daily Coffee", "coffee", "Dec 7, 2026", "Food", "Completed", -6.5],
  ["Best Buy", "Phone accessories", "cart", "Dec 7, 2026", "Shopping", "Completed", -29.99],
  ["YouTube Premium", "Monthly subscription", "music", "Dec 6, 2026", "Entertainment", "Completed", -13.99],
  ["Panda Express", "Lunch with colleagues", "meal", "Dec 6, 2026", "Food", "Completed", -12.4],
  ["Gas Company", "Monthly utility payment", "power", "Dec 5, 2026", "Services", "Completed", -31.6],
  ["Foot Locker", "Running shoes", "bag", "Dec 5, 2026", "Shopping", "Completed", -52.0],
  ["Dunkin'", "Coffee & donut", "coffee", "Dec 4, 2026", "Food", "Completed", -7.8],
  ["Lyft", "Ride home", "car", "Dec 4, 2026", "Services", "Completed", -18.9],
  ["Costco", "Bulk groceries", "cart", "Dec 3, 2026", "Shopping", "Completed", -76.4],
  ["Hulu", "Monthly subscription", "movie", "Dec 3, 2026", "Entertainment", "Completed", -17.99],
  ["Chick-fil-A", "Lunch", "meal", "Dec 2, 2026", "Food", "Completed", -11.35],
  ["Gym Membership", "Monthly membership", "gym", "Dec 2, 2026", "Services", "Completed", -29.0],
  ["Barnes & Noble", "Books", "bag", "Dec 2, 2026", "Shopping", "Completed", -24.5],
  ["Starbucks Coffee", "Daily Coffee", "coffee", "Dec 1, 2026", "Food", "Completed", -6.5],
  ["iCloud Storage", "Monthly subscription", "cloud", "Dec 1, 2026", "Services", "Completed", -2.99],
  ["Refund: Zara", "Order #118301 Return", "refund", "Dec 1, 2026", "Shopping", "Completed", 45.0],
  ["PlayStation Store", "Game add-on", "game", "Dec 1, 2026", "Entertainment", "Completed", -14.99],
  ["McDonald's", "Breakfast", "meal", "Dec 1, 2026", "Food", "Completed", -8.4],
  ["Walgreens", "Pharmacy", "bag", "Dec 1, 2026", "Shopping", "Completed", -18.6],
  ["IKEA", "Home & Furniture", "cart", "Dec 1, 2026", "Shopping", "Completed", -179.85],
];

// eslint-disable-next-line react-refresh/only-export-components
export const transactions = rows.map(
  ([name, note, kind, date, category, status, amount], i) => ({
    id: i + 1,
    name,
    note,
    date,
    category,
    status,
    amount,
    ...kinds[kind], // icon, bg, text
  })
);

// ---------------------------------------------------------------
// COMPONENT
// ---------------------------------------------------------------
const Transactionstable = ({
  transactions = [],
  total = 0,
  start = 0,
  hasPrevious = false,
  hasNext = false,
  onPrevious,
  onNext,
}) => {

  // ---------------------------------------------------------------
  // DATA
  // align: which side the column text sits on
  // ---------------------------------------------------------------
  const columns = [
    { label: "Transaction", align: "text-left" },
    { label: "Date", align: "text-left" },
    { label: "Category", align: "text-left" },
    { label: "Status", align: "text-left" },
    { label: "Amount", align: "text-right" },
  ];

  // colours for the category pills and the status dots
  const categoryPill = {
    Shopping: "bg-teal-100 text-teal-700",
    Services: "bg-blue-100 text-blue-700",
    Food: "bg-orange-100 text-orange-700",
    Entertainment: "bg-purple-100 text-purple-700",
  };

  const statusDot = {
    Completed: "bg-green-500",
    Pending: "bg-gray-400",
  };

  // ---------------------------------------------------------------
  // HELPERS
  // ---------------------------------------------------------------
  // -2099 -> "-$2,099.00"   89.5 -> "+$89.50"
  const formatAmount = (n) => {
    const sign = n < 0 ? "-" : "+";
    const value = Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${sign}$${value}`;
  };

  // "Showing 8 to 14 of 48 transactions"
  const first = transactions.length === 0 ? 0 : start + 1;
  const last = start + transactions.length;

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const pageBtn =
    "rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 cursor-pointer transition hover:bg-gray-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:active:scale-100";

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="overflow-hidden rounded-2xl bg-white mt-5 shadow-sm">

      {/* scrolls sideways on small screens instead of squashing the columns */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[42rem] text-left">
          <thead>
            <tr className="border-b border-gray-100 text-xs text-gray-500 bg-[#F7FAFC]">
              {columns.map((c) => (
                <th key={c.label} scope="col" className={`px-5 py-3.5 font-normal ${c.align}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {transactions.map((t) => {
              const Icon = t.icon;
              return (
                <tr key={t.id} className="transition hover:bg-gray-50/60">
                  {/* transaction */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${t.bg} 
                      ${t.text}`}>
                        <Icon size={15} />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-gray-900">
                          {t.name}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {t.note}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* date */}
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-gray-500">
                    {t.date}
                  </td>

                  {/* category pill */}
                  <td className="px-5 py-3.5">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium 
                    ${categoryPill[t.category]}`}>
                      {t.category}
                    </span>
                  </td>

                  {/* status */}
                  <td className="px-5 py-3.5">
                    <span className="flex items-center gap-2 text-xs text-gray-700">
                      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[t.status]}`} />
                      {t.status}
                    </span>
                  </td>

                  {/* amount */}
                  <td className={`whitespace-nowrap px-5 py-3.5 text-right text-xs font-bold ${
                  t.amount < 0 ? "text-gray-900" : "text-green-700"}`}>
                    {formatAmount(t.amount)}
                  </td>
                </tr>
              );
            })}

            {/* nothing matched the filters */}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-5 py-10 text-center text-xs text-gray-500">
                  No transactions match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* footer: count + pagination buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
        <p className="text-xs text-gray-500">
          Showing {first} to {last} of {total} transactions
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={onPrevious} disabled={!hasPrevious} className={pageBtn}>
            Previous
          </button>
          <button type="button" onClick={onNext} disabled={!hasNext} className={pageBtn}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default Transactionstable;