"use client";

import { useState } from "react";
import {
  Mail,
  Table2,
  PenLine,
  Star,
  TrendingUp,
  Award,
} from "lucide-react";

const RECOMMENDATIONS = [
  {
    icon: Mail,
    title: "Summarize today's emails",
    desc: "Your inbox picked up 14 new threads since 9am",
  },
  {
    icon: Table2,
    title: "Clean up the Q3 spreadsheet",
    desc: "You've opened this file three times this week",
  },
  {
    icon: PenLine,
    title: "Draft a follow-up to Sarah",
    desc: "Last reply from her was two days ago",
  },
];

const HISTORY = [
  { id: 1, title: "Summarized the product roadmap doc", time: "Today, 10:42" },
  { id: 2, title: "Generated 5 image variations for the landing page", time: "Today, 09:15" },
  { id: 3, title: "Drafted Q3 newsletter copy", time: "Yesterday" },
  { id: 4, title: "Cleaned up the customer feedback spreadsheet", time: "Yesterday" },
  { id: 5, title: "Transcribed the team standup call", time: "2 days ago" },
];

const CHART = [38, 52, 41, 67, 58, 30, 74];
const CHART_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const BADGES = [
  { label: "First chat", unlocked: true },
  { label: "7-day streak", unlocked: true },
  { label: "10 integrations", unlocked: false },
  { label: "Power user", unlocked: false },
];

export default function Dashboard({ activeTab, onSetTab }) {
  const [favorites, setFavorites] = useState(new Set([2, 4]));

  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const list = activeTab === "favorites" ? HISTORY.filter((h) => favorites.has(h.id)) : HISTORY;

  return (
    <section className="container bento">
      <div className="panel glass">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="panel-title">Recommended for you</div>
        </div>
        {RECOMMENDATIONS.map((r) => {
          const Icon = r.icon;
          return (
            <div className="rec-row" key={r.title}>
              <span className="ico">
                <Icon size={15} />
              </span>
              <div>
                <div className="title">{r.title}</div>
                <div className="desc">{r.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel glass">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="panel-title">Activity</div>
        </div>
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
            onClick={() => onSetTab("history")}
          >
            History
          </button>
          <button
            className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => onSetTab("favorites")}
          >
            Favorites
          </button>
        </div>
        <div>
          {list.length === 0 && (
            <p style={{ color: "var(--text-faint)", fontSize: 13 }}>
              Nothing favorited yet — star an item from your history.
            </p>
          )}
          {list.map((h) => (
            <div className="list-row" key={h.id}>
              <div>
                <div>{h.title}</div>
                <div className="meta">{h.time}</div>
              </div>
              <button
                className={`star-btn ${favorites.has(h.id) ? "on" : ""}`}
                onClick={() => toggleFavorite(h.id)}
                aria-label="Toggle favorite"
              >
                <Star size={15} fill={favorites.has(h.id) ? "currentColor" : "none"} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="panel glass">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="panel-title">
            <TrendingUp size={15} /> Activity, last 7 days
          </div>
        </div>
        <div className="chart">
          {CHART.map((v, i) => (
            <div className="bar" key={i} style={{ height: `${v}%` }} />
          ))}
        </div>
        <div className="chart-foot">
          {CHART_LABELS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>

        <div className="panel-title" style={{ marginTop: 6 }}>
          <Award size={15} /> Achievements
        </div>
        <div className="badge-row">
          {BADGES.map((b) => (
            <span className={`badge ${b.unlocked ? "unlocked" : ""}`} key={b.label}>
              {b.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
