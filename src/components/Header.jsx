import { useDarkMode } from '../hooks/useDarkMode';

export default function Header() {
  const { darkMode, toggle } = useDarkMode();

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🧠</span>
          <div>
            <h1>AI Quiz Generator</h1>
            <p className="tagline">Turn any text into an interactive quiz</p>
          </div>
        </div>
        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
