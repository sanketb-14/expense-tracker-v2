import DashboardNav from "../components/DashboardNav";
import { Outlet } from "react-router-dom";


const DashBoardLayout = () => {


  return (
    <>
    
      <div className="flex flex-col sm:flex-row">
        <aside>
          <DashboardNav />
        </aside>
        <Outlet />
      </div>
    </>
  );
};

export default DashBoardLayout;
