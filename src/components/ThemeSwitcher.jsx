import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <p>Gjeldende tema: {theme}</p>
      <button
        type="button"
        className="counter"
        onClick={() => {
          toggleTheme();
        }}
      >
        Bytt tema
      </button>
    </>
  );
}
