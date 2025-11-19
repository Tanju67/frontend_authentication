import { Outlet } from "react-router-dom";
import { useThemeStore } from "../shared/store/useThemeStore";
import Navbar from "../shared/uiElements/Navbar";

function RootLayout() {
  const { theme } = useThemeStore();

  return (
    <main data-theme={theme} className="min-h-screen">
      <Navbar />
      <Outlet />
    </main>
  );
}

export default RootLayout;
