const Settingsfooter = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const app = { label: "App Version", version: "v4.2.0 (Build 829)" };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <footer className="flex justify-between border-t border-gray-200 px-3 pt-5">
      <div>
        <p className="text-xs font-medium text-gray-900">
          {app.label}
        </p>
        <p className="text-[10px] text-gray-500">
          {app.version}
        </p>
      </div>

      <button type="button" className="text-xs font-semibold text-red-600 transition hover:underline cursor-pointer">
        Sign out from all devices
      </button>
    </footer>
  );
};

export default Settingsfooter;