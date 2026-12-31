import { KeyRound, TriangleAlert, Eye, ChevronRight } from "lucide-react";

const Securitysettings = () => {
  
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const actions = [
    {
      id: "pin",
      label: "Change PIN",
      icon: <KeyRound size={14} />,
      iconBg: "bg-purple-50",
      iconText: "text-purple-600",
    },
    {
      id: "lost",
      label: "Report Lost or Stolen",
      icon: <TriangleAlert size={14} />,
      iconBg: "bg-red-50",
      iconText: "text-red-500",
    },
    {
      id: "digital",
      label: "View Digital Card",
      icon: <Eye size={14} />,
      iconBg: "bg-gray-100",
      iconText: "text-gray-600",
    },
  ];

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <h2 className="px-4 py-4 text-sm font-bold text-gray-900 sm:px-5">
        Security Settings
      </h2>

      <ul className="divide-y divide-gray-100 border-t border-gray-100">
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition 
            hover:bg-gray-50 cursor-pointer sm:px-5">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.iconBg} 
              ${a.iconText}`}>
                {a.icon}
              </span>
              <span className="flex-1 text-xs font-medium text-gray-800">
                {a.label}
              </span>
              <ChevronRight size={15} className="shrink-0 text-gray-400" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Securitysettings;