export default function Hero() {
  return (
    <section className="hero container">
      <div>
        <span className="eyebrow">Agent online</span>
        <h1>
          Command your agent <br />
          from one <em>glass deck.</em>
        </h1>
        <p className="hero-sub">
          Chat, speak, drop files or images, and pick up exactly where you
          left off. Every action lives in one console — tuned to how you
          actually work, not a generic dashboard.
        </p>
      </div>

      <div className="status-card glass">
        <div className="status-head">
          <span>Agent status</span>
          <span className="status-live">
            <span className="blip" /> live
          </span>
        </div>
        <div className="status-grid">
          <div className="status-metric">
            <div className="num mono">99.98%</div>
            <div className="label">Uptime, 30d</div>
          </div>
          <div className="status-metric">
            <div className="num mono">128</div>
            <div className="label">Tasks this week</div>
          </div>
          <div className="status-metric">
            <div className="num mono">0.6s</div>
            <div className="label">Avg. response</div>
          </div>
          <div className="status-metric">
            <div className="num mono">12</div>
            <div className="label">Tools connected</div>
          </div>
        </div>
      </div>
    </section>
  );
}
