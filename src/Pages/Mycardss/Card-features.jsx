import { Snowflake, Globe, Wifi } from "lucide-react";

const Cardfeatures = ({ features, onToggle }) => {
  // ---------------------------------------------------------------
  // DATA
  // key must match a name in the features state in index.jsx
  // ---------------------------------------------------------------
  const items = [
    {
      key: "freeze",
      title: "Freeze Card",
      subtitle: "Temporarily lock",
      icon: <Snowflake size={16} />,
      iconBg: "bg-blue-50",
      iconText: "text-blue-600",
    },
    {
      key: "international",
      title: "International",
      subtitle: "Enable payments",
      icon: <Globe size={16} />,
      iconBg: "bg-teal-50",
      iconText: "text-teal-600",
    },
    {
      key: "contactless",
      title: "Contactless",
      subtitle: "Tap to pay",
      icon: <Wifi size={16} className="rotate-90" />,
      iconBg: "bg-orange-50",
      iconText: "text-orange-500",
    },
  ];

  // ---------------------------------------------------------------
  // RENDER
  // one card per row on phones, three side by side from md (768px) up
  // ---------------------------------------------------------------
  return (
    <section className="grid gap-3 sm:gap-4 md:grid-cols-3">
      {items.map((item) => {
        const on = features[item.key];
        return (
          <div key={item.key} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} 
            ${item.iconText}`}>
              {item.icon}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-gray-900">
                {item.title}
              </span>
              <span className="block text-[10px] text-gray-500">
                {item.subtitle}
              </span>
            </span>

            {/* switch: lime when on, grey when off.
                the invisible ::before makes the area you can tap bigger than the switch */}
            <button type="button" role="switch" aria-checked={on} aria-label={item.title} onClick={() => onToggle(item.key)}
            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer before:absolute 
            before:-inset-2 before:content-[''] ${
                on ? "bg-[#E7FF5C]" : "bg-gray-200"
              }`}>
              <span className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full shadow transition-transform ${
              on ? "translate-x-4 bg-[#00190C]" : "translate-x-0 bg-white" }`} />
            </button>
          </div>
        );
      })}
    </section>
  );
};

export default Cardfeatures;