import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Topbar({ onMenu }) {
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const submitSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    navigate(`/solutions?search=${encodeURIComponent(query.trim())}`);
  };
  return (
    <header className="topbar">
      <button
        className="menu-toggle"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <i className="bi bi-list" />
      </button>
      <form className="search-wrap" onSubmit={submitSearch}>
        <i className="bi bi-search" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for solutions, resources, or departments..."
          aria-label="Search"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <i className="bi bi-x-lg" />
          </button>
        )}
      </form>
      <div className="top-actions">
        <div className="popover-wrap">
          <button
            className="icon-action notification"
            onClick={() => setNoticeOpen(!noticeOpen)}
            aria-label="Notifications"
          >
            <i className="bi bi-bell" />
            <span />
          </button>
          {noticeOpen && (
            <div className="small-popover">
              <b>Notifications</b>
              <p>You’re all caught up.</p>
            </div>
          )}
        </div>
        <div className="popover-wrap">
          <button
            className="profile"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <span className="avatar">
              <i className="bi bi-person-fill" />
            </span>
            <span className="welcome">
              Welcome<strong>iTVet</strong>
            </span>
            <i className="bi bi-chevron-down profile-chevron" />
          </button>
          {profileOpen && (
            <div className="small-popover profile-pop">
              <b>Guest account</b>
              <p>Sign in to access your workspace.</p>
              <button
                className="mini-button"
                onClick={() => setProfileOpen(false)}
              >
                Sign in
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
