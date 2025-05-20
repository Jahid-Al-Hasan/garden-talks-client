import React, { useContext, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import { ThemeContext } from "../provider/ThemeContext";

const RootLayout = () => {
  const { theme } = useContext(ThemeContext);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main>
        <section>
          <Outlet />
        </section>
      </main>
      <footer></footer>
    </div>
  );
};

export default RootLayout;
