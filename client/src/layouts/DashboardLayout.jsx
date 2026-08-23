import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="app-shell">

      <Sidebar />

      <div className="lg:pl-64">

        <Navbar />

        <main className="mx-auto min-h-[calc(100vh-72px)] max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

          {children}

        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;