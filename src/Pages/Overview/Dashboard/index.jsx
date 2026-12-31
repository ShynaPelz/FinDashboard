import Dashboardoverview from "./Dashboard-overview";
import Savingsgoal from "./Savings-goal";
import Recenttransactions from "./Recent-transactions";
import Cards from "../Cards"; // Cards lives in a sibling folder, so go up one level first

const Dashboard = () => {
  return (
    // under xl (1280px) everything is one column: phones, iPad Mini and iPad Pro portrait.
    // from xl: two columns. The left one is flexible (minmax(0,1fr) = "take what is left")
    // and the right one is a fixed 24rem. A fixed left width used to push the page sideways on 1280px screens.
    <section className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_24rem] pb-6 xl:items-start">
      
      {/* ===== left column ===== */}
      <div className="min-w-0">
        <Dashboardoverview />
        <Savingsgoal />
        <Recenttransactions />
      </div>

      {/* ===== right column ===== */}
      <div className="min-w-0">
        <Cards />
      </div>
    </section>
  );
};

export default Dashboard;