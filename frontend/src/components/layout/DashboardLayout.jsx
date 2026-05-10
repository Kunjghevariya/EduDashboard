import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileSidebar from "./MobileSidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-3 px-3 py-3 sm:px-4 lg:px-6">
        <Sidebar />

        <div className="min-w-0 flex-1">
          <Header />

          <main className="pb-24 lg:pb-6">
            <div className="flex flex-col gap-6">
              {children}
            </div>
          </main>
        </div>
      </div>

      <MobileSidebar />
    </div>
  );
};

export default DashboardLayout;
