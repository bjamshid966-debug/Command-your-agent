"use client";

import { useRef, useState } from "react";
import {
  MessageCircle,
  Mic,
  FileUp,
  ImageUp,
  History,
  Star,
} from "lucide-react";

export default function ActionDock({
  onOpenChat,
  voiceActive,
  onToggleVoice,
  activeTab,
  onSetTab,
}) {
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const [fileName, setFileName] = useState(null);
  const [imageName, setImageName] = useState(null);

  return (
    <section className="container" style={{ marginTop: -8 }}>
      <div className="dock glass">
        <button
          className="dock-btn glow-amber"
          onClick={onOpenChat}
          aria-label="Start a chat with your agent"
        >
          <span className="ico">
            <MessageCircle size={17} />
          </span>
          <span className="label">Chat</span>
          <span className="sub">Quick launch</span>
        </button>

        <button
          className={`dock-btn glow-mint ${voiceActive ? "active" : ""}`}
          onClick={onToggleVoice}
          aria-pressed={voiceActive}
          aria-label="Toggle voice mode"
        >
          <span className="ico">
            <Mic size={17} />
          </span>
          <span className="label">Voice</span>
          <span className="sub">{voiceActive ? "Listening…" : "Tap to speak"}</span>
        </button>

        <button
          className="dock-btn glow-amber"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Upload a file"
        >
          <span className="ico">
            <FileUp size={17} />
          </span>
          <span className="label">Files</span>
          <span className="sub">{fileName ?? "Upload"}</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
        />

        <button
          className="dock-btn glow-mint"
          onClick={() => imageInputRef.current?.click()}
          aria-label="Upload an image"
        >
          <span className="ico">
            <ImageUp size={17} />
          </span>
          <span className="label">Images</span>
          <span className="sub">{imageName ?? "Upload"}</span>
        </button>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => setImageName(e.target.files?.[0]?.name ?? null)}
        />

        <button
          className={`dock-btn glow-amber ${activeTab === "history" ? "active" : ""}`}
          onClick={() => onSetTab("history")}
          aria-label="View request history"
        >
          <span className="ico">
            <History size={17} />
          </span>
          <span className="label">History</span>
          <span className="sub">Past requests</span>
        </button>

        <button
          className={`dock-btn glow-mint ${activeTab === "favorites" ? "active" : ""}`}
          onClick={() => onSetTab("favorites")}
          aria-label="View favorites"
        >
          <span className="ico">
            <Star size={17} />
          </span>
          <span className="label">Favorites</span>
          <span className="sub">Saved actions</span>
        </button>
      </div>
    </section>
  );
}
