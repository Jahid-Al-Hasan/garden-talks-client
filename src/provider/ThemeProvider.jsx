import React, { useState } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const themeInfo = {
    theme,
    setTheme,
  };
  return (
    <div>
      <ThemeContext value={themeInfo}>{children}</ThemeContext>
    </div>
  );
};

export default ThemeProvider;
