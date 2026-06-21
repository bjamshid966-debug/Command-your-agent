"use client";

import { useState } from "react";
import { X, Send } from "lucide-react";

const STARTER_MESSAGES = [
  {
    from: "agent",
    text: "Hey — I'm online and connected to your tools. What should we tackle first?",
  },
];

const CANNED_REPLIES = [
  "Got it. I'll pull that together and flag anything that needs your call.",
  "On it — checking your connected tools now, one moment.",
  "Done. I've saved this to your history so you can revisit it anytime.",
];

export default function ChatDrawer({ open, onClose, voiceActive }) {
  const [messages, setMessages] = useState(STARTER_MESSAGES);
  const [input, setInput] = useState("");

  if (!open) return null;

  function send() {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    const reply = CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)];
    setTimeout(() => {
      setMessages((m) => [...m, { from: "agent", text: reply }]);
    }, 500);
  }

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="drawer" role="dialog" aria-label="Agent chat">
        <div className="drawer-head">
          <div style={{ fontWeight: 600, fontFamily: "var(--font-display)" }}>
            Chat with your agent
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close chat">
            <X size={16} />
          </button>
        </div>

        {voiceActive && (
          <div className="voice-strip">
            <span className="blip" /> Voice mode is on — your agent will read replies aloud.
          </div>
        )}

        <div className="drawer-body">
          {messages.map((m, i) => (
            <div className={`bubble ${m.from}`} key={i}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="drawer-foot">
          <input
            className="drawer-input"
            placeholder="Ask your agent anything…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button className="send-btn" onClick={send} aria-label="Send message">
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
