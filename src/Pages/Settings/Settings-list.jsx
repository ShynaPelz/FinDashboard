import {
  User,
  Snowflake,
  ShieldCheck,
  Share2,
  FileLock,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";

const Settingslist = () => {
  // ---------------------------------------------------------------
  // DATA
  // icon = a lucide component, iconBg / iconText = the circle colours
  // verified: true = shows the blue tick next to the title
  // ---------------------------------------------------------------
  const settings = [
    {
      id: "profile",
      title: "Profile",
      description: "Manage personal details, photo, and identity verification status.",
      icon: User,
      iconBg: "bg-blue-50",
      iconText: "text-blue-600",
      verified: true,
    },
    {
      id: "freeze",
      title: "Freeze Card",
      description:
        "Quick access to temporarily lock/unlock your active bank cards for security.",
      icon: Snowflake,
      iconBg: "bg-red-50",
      iconText: "text-red-500",
    },
    {
      id: "security",
      title: "Security & Privacy",
      description:
        "Manage password, two-factor authentication, and biometric login settings.",
      icon: ShieldCheck,
      iconBg: "bg-purple-50",
      iconText: "text-purple-600",
    },
    {
      id: "apps",
      title: "Connected Apps",
      description:
        "View and manage third-party services linked to your bank account (like Plaid or Apple Pay).",
      icon: Share2,
      iconBg: "bg-teal-50",
      iconText: "text-teal-600",
    },
    {
      id: "data",
      title: "Data & Privacy",
      description:
        "Control your data sharing preferences and download your personal data report.",
      icon: FileLock,
      iconBg: "bg-orange-50",
      iconText: "text-orange-500",
    },
  ];

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <ul id="Settings" className="space-y-3">
      {settings.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.id}>
            <button type="button" className="flex w-full items-center gap-4 rounded-2xl bg-white px-5 py-4 text-left 
            shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-[#0F4D3F] cursor-pointer">

              {/* icon circle */}
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full 
              ${s.iconBg} ${s.iconText}`}>
                <Icon size={16} />
              </span>

              {/* title + description */}
              <span className="flex-1">
                <span className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
                  {s.title}
                  {s.verified && (
                    <BadgeCheck size={14} className="text-blue-500" aria-label="Verified" />
                  )}
                </span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  {s.description}
                </span>
              </span>
              <ChevronRight size={16} className="shrink-0 text-gray-400" />
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default Settingslist;