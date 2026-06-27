

import { useState } from "react";

import {
  FaSearch,
  FaBell,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Header({
  search,
  setSearch,
  darkMode,
  setDarkMode,
}) {
  const [showNotification, setShowNotification] =
    useState(false);

  return (
    <div className="header">

      <div className="search-container">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="header-right">

        <div
          className="notification"
          onClick={() =>
            setShowNotification(
              !showNotification
            )
          }
        >
          <FaBell />
        </div>

        <div
          className="theme-toggle"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </div>

        <div className="profile">
          👩‍🍳
        </div>

      </div>

      {showNotification && (
        <div className="notification-box">
          <p>🍕 New Pizza Recipes Added</p>
          <p>🍰 Dessert Collection Updated</p>
          <p>🥗 Healthy Recipes Available</p>
        </div>
      )}

    </div>
  );
}

export default Header;