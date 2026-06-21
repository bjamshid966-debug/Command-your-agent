"use client";

import { useState } from "react";
import { Search, Bell, Settings, Sparkles } from "lucide-react";

const NOTIFICATIONS = [
  { title: "Weekly report is ready", time: "2m ago" },
  { title: "New integration available: Linear", time: "1h ago" },
  { title: "Agent finished the data cleanup task", time: "3h ago" },
];

export default function TopBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">
          <Sparkles size={16} strokeWidth={2.4} />
        </span>
        Deck
      </div>

      <div className="topbar-search glass">
        <Search size={15} />
        <span>Search actions, files, history…</span>
      </div>

      <div className="topbar-actions">
        <div style={{ position: "relative" }}>
          <button
            className="icon-btn"
            aria-label="Notifications"
            onClick={() => setOpen((v) => !v)}
          >
            <Bell size={17} />
            <span className="dot" />
          </button>
          {open && (
            <div className="dropdown glass-strong">
              {NOTIFICATIONS.map((n) => (
                <div className="dropdown-item" key={n.title}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{n.title}</div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--text-faint)" }}>
                      {n.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="icon-btn" aria-label="Settings">
          <Settings size={17} />
        </button>

        <div className="avatar" aria-hidden="true" />
      </div>
    </header>
  );
}
