import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle theme
      </button>
    </div>
  );
}

export default Navbar;