import Settingslist from "./Settings-list";
import Settingsfooter from "./Settings-footer";

const Settings = () => {
  return (
    // max-w keeps the rows from stretching across a very wide screen
    <div className="max-w-4xl m-auto space-y-6 pb-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Settings
      </h1>

      <Settingslist />
      <Settingsfooter />
    </div>
  );
};

export default Settings;