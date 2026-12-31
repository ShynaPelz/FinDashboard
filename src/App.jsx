import { Route, Routes } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Topbar from "./Components/Topbar";
import Dashboard from "./Pages/Overview/Dashboard"; // the index.jsx inside the Dashboard folder
import Cards from "./Pages/Overview/Cards"; // the index.jsx inside the Cards folder
import Transactions from "./Pages/Transactions";
import Settings from "./Pages/Settings";
import Mycardss from "./Pages/Mycardss";
import Savings from "./Pages/Savings";

const App = () => {
  return (
    // h-dvh = the height you can actually SEE (it follows Safari's address bar and toolbar).
    // h-screen / min-h-screen are as tall as the page would be with the toolbars hidden, so on an iPhone
    // the page ended up taller than the screen and the whole page (top bar included) scrolled away.
    // overflow-hidden = this outer box never scrolls: only <main> below does.
    <div className="h-dvh overflow-hidden">
      <div className="flex h-full">
        
        {/* left: sidebar, fixed width */}
        <Sidebar />

        {/* right: everything else, takes the remaining space.
            min-w-0 stops wide content from stretching this column past the screen on a phone */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />

          {/* the only scrolling area. overscroll-y-contain: when you reach the end of the list
              the scroll stops here instead of being passed on to the whole page */}
          <main className="flex-1 overflow-y-auto overscroll-y-contain bg-[#F7FAFC] p-4 sm:p-6">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="/overview" element={<Dashboard />} />
              <Route path="/cards" element={<Cards />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/mycardss" element={<Mycardss />} />
              <Route path="/savings" element={<Savings />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;