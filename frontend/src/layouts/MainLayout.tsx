import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Header />

      <div>
        <Sidebar />

        <main>
          <Outlet />
        </main>
      </div>

      <Footer />
    </>
  );
}

export default MainLayout;