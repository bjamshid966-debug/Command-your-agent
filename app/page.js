"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import ActionDock from "@/components/ActionDock";
import Dashboard from "@/components/Dashboard";
import IntegrationsRail from "@/components/IntegrationsRail";
import ChatDrawer from "@/components/ChatDrawer";
import Footer from "@/components/Footer";

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeTab, setActiveTab] = useState("history");

  return (
    <main className="shell">
      <div className="aurora" aria-hidden="true" />

      <TopBar />
      <Hero />
      <ActionDock
        onOpenChat={() => setChatOpen(true)}
        voiceActive={voiceActive}
        onToggleVoice={() => setVoiceActive((v) => !v)}
        activeTab={activeTab}
        onSetTab={setActiveTab}
      />
      <Dashboard activeTab={activeTab} onSetTab={setActiveTab} />
      <IntegrationsRail />
      <Footer />

      <ChatDrawer
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        voiceActive={voiceActive}
      />
    </main>
  );
}
