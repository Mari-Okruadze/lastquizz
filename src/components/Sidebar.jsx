import React from "react";
import { HomeIcon, FilmsIcon, SeriesIcon, SavedIcon } from "./Icons";

const NAV_ITEMS = [
  { icon: <HomeIcon />, label: "Home" },
  { icon: <FilmsIcon />, label: "Movies" },
  { icon: <SeriesIcon />, label: "TV Series" },
  { icon: <SavedIcon />, label: "Bookmarked" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <>
      <nav className="sidebar">
        <div className="logo-wrap">
          <img src="/src/assets/movie.png" alt="Logo" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
        </div>

        <ul className="nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="nav-item">
              <button
                className={`nav-btn ${activePage === item.label ? "active" : ""}`}
                onClick={() => setActivePage(item.label)}
                title={item.label}
              >
                {item.icon}
              </button>
            </li>
          ))}
        </ul>

        <div className="avatar">
          <div className="avatar-circle">
            <img src="/src/assets/logo.png" alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
          </div>
        </div>
      </nav>

      <div className="mobile-topbar">
        <div className="logo-wrap" style={{ margin: 0 }}>
          <img src="/src/assets/movie.png" alt="Logo" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "flex", alignItems: "center", justifyContent: "center" }} />
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={`nav-btn ${activePage === item.label ? "active" : ""}`}
              onClick={() => setActivePage(item.label)}
              style={{ padding: 4 }}
              title={item.label}
            >
              {item.icon}
            </button>
          ))}
        </div>

        <div className="avatar-circle">
          <img src="/src/assets/logo.png" alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
        </div>
      </div>
    </>
  );
}