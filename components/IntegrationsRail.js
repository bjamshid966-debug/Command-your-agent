import {
  Mail,
  MessageSquare,
  FileText,
  GitBranch,
  PenTool,
  Calendar,
  Database,
  Plug,
} from "lucide-react";

const TOOLS = [
  { name: "Gmail", icon: Mail },
  { name: "Slack", icon: MessageSquare },
  { name: "Notion", icon: FileText },
  { name: "GitHub", icon: GitBranch },
  { name: "Figma", icon: PenTool },
  { name: "Calendar", icon: Calendar },
  { name: "Drive", icon: Database },
  { name: "Add a tool", icon: Plug },
];

export default function IntegrationsRail() {
  return (
    <section className="container rail-wrap">
      <div className="section-head">
        <h2>Connected tools</h2>
        <span className="hint">12 active</span>
      </div>
      <div className="rail">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <div className="chip glass" key={t.name}>
              <span className="ico">
                <Icon size={15} />
              </span>
              {t.name}
            </div>
          );
        })}
      </div>
    </section>
  );
}
