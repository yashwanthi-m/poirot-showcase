import { useState, useEffect } from "react";

const PoirotShowcase = () => {
  const [loaded, setLoaded] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: "🔇",
      title: "Zero WhatsApp Notifications",
      desc: "WhatsApp notifications stay OFF permanently. Poirot reads everything silently in the background.",
    },
    {
      icon: "🔑",
      title: "OTP Auto-Fill Magic",
      desc: "WhatsApp OTPs forwarded to iMessage. iOS auto-detects them → tap to autofill. No app switching.",
    },
    {
      icon: "📬",
      title: "3x Daily Intelligence Briefs",
      desc: "Morning, afternoon, evening digests via iMessage. Priority-sorted. Smart-grouped. One screen max.",
    },
    {
      icon: "🛡️",
      title: "3-Step Send Protocol",
      desc: "Poirot NEVER sends messages without explicit approval. Confirm recipient → confirm draft → secret code word.",
    },
    {
      icon: "💰",
      title: "Money & Payment Alerts",
      desc: "Payment-related alerts come directly to iMessage so you stay on top of things.",
    },
    {
      icon: "📦",
      title: "Order & Travel Tracking",
      desc: "Order updates, shipping status, flight changes — all forwarded to iMessage. Promos silenced completely.",
    },
  ];

  const demoFlow = [
    {
      role: "poirot",
      msg: "📬 Good morning! Here's your WhatsApp briefing.\n📊 27 messages | 12 contacts | 3 from favs\n\n🔴 URGENT\n• Mom: Asked about dinner plans (⏰ 2h ago)\n• Chaitu: 4 msgs about project deadline\n\n💰 MONEY\n• Rahul: Sent ₹5000, asking to confirm\n\n📅 EVENT\n• College group: Reunion planned for Mar 15\n\n✅ 18 messages skipped (memes, forwards)",
    },
    { role: "user", msg: "Who's waiting on me?" },
    {
      role: "poirot",
      msg: "🟡 WAITING ON YOU\n• Mom — \"What time are you coming?\" (2h ago)\n• Chaitu — \"Did you push the code?\" (45min ago)\n• Priya — \"Can you review the doc?\" (3h ago)",
    },
    { role: "user", msg: "Draft a reply to Mom saying I'll be home by 8" },
    {
      role: "poirot",
      msg: "📤 Sending to: Mom\nMessage: \"Hey Mom, I'll be home by 8!\"\n\nType the code word to send.",
    },
  ];

  const techStack = [
    { label: "OpenClaw", detail: "Agent framework + gateway" },
    { label: "wacli", detail: "WhatsApp message reader" },
    { label: "imsg", detail: "iMessage CLI sender" },
    { label: "BlueBubbles", detail: "iMessage bridge" },
    { label: "Telegram Bot", detail: "Chat interface" },
    { label: "Cron Jobs", detail: "3x daily automated summaries" },
    { label: "Heartbeat", detail: "60-min monitoring loop" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#e8e8e8",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        overflow: "hidden",
      }}
    >
      {/* Grain overlay */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
          pointerEvents: "none",
          zIndex: 999,
        }}
      />

      {/* Hero */}
      <div
        style={{
          padding: "80px 40px 30px",
          maxWidth: 900,
          margin: "0 auto",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(30px)",
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(42px, 6vw, 72px)",
            fontWeight: 400,
            lineHeight: 1.05,
            margin: "24px 0",
            letterSpacing: -2,
          }}
        >
          <span style={{ color: "#fff" }}>Poirot</span>{" "}
          <span style={{ fontSize: "clamp(38px, 5vw, 64px)" }}>🕵️</span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Superhuman for WhatsApp
          </span>
        </h1>

        <p
          style={{
            fontSize: 20,
            lineHeight: 1.7,
            color: "#999",
            maxWidth: 620,
            margin: "24px 0 20px",
          }}
        >
          An AI agent that silently monitors WhatsApp, triages every message by
          priority, forwards OTPs to iMessage for auto-fill, and delivers
          intelligence briefs — so you never need to open WhatsApp often.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
          <Tag text="Built by Yashwanthi" />
          <Tag text="OpenClaw 2026.3.2" />
          <Tag text="100% Local / Private" />
          <Tag text="WhatsApp + iMessage + Telegram" />
        </div>
      </div>

      {/* The Problem */}
      <Section delay={200} loaded={loaded}>
        <SectionTitle>The Problem</SectionTitle>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 20,
            marginTop: 32,
          }}
        >
          <ProblemCard number="200+" label="unread messages daily" />
          <ProblemCard number="80%" label="are noise (forwards, memes, promos)" />
          <ProblemCard number="30min" label="average daily time lost to WhatsApp chaos" />
          <ProblemCard number="0" label="way to prioritize without reading everything" />
        </div>
      </Section>

      {/* Features */}
      <Section delay={400} loaded={loaded}>
        <SectionTitle>What Poirot Does</SectionTitle>
        <div style={{ marginTop: 32 }}>
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => setActiveFeature(i)}
              style={{
                display: "flex",
                gap: 20,
                padding: "20px 24px",
                marginBottom: 8,
                borderRadius: 12,
                cursor: "pointer",
                background:
                  activeFeature === i
                    ? "linear-gradient(135deg, rgba(37,211,102,0.08), rgba(18,140,126,0.04))"
                    : "transparent",
                border:
                  activeFeature === i
                    ? "1px solid rgba(37,211,102,0.2)"
                    : "1px solid transparent",
                transition: "all 0.4s ease",
              }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>{f.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 600,
                    color: activeFeature === i ? "#fff" : "#aaa",
                    fontFamily: "'Courier New', monospace",
                    transition: "color 0.3s",
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: "#777",
                    marginTop: 6,
                    lineHeight: 1.6,
                    maxHeight: activeFeature === i ? 100 : 0,
                    opacity: activeFeature === i ? 1 : 0,
                    overflow: "hidden",
                    transition: "all 0.4s ease",
                  }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Architecture */}
      <Section delay={500} loaded={loaded}>
        <SectionTitle>Architecture</SectionTitle>
        <div
          style={{
            marginTop: 32,
            padding: 32,
            background: "#111",
            borderRadius: 16,
            border: "1px solid #222",
            fontFamily: "'Courier New', monospace",
            fontSize: 13,
            lineHeight: 2.2,
            color: "#888",
          }}
        >
          <div style={{ color: "#25D366" }}>
            WhatsApp (silent) → wacli reads messages
          </div>
          <div style={{ color: "#fff", paddingLeft: 24 }}>
            ↓ OpenClaw Gateway + Poirot Skill
          </div>
          <div style={{ color: "#f59e0b", paddingLeft: 48 }}>
            ├── 🔴 Urgent? → iMessage instant alert
          </div>
          <div style={{ color: "#f59e0b", paddingLeft: 48 }}>
            ├── 🔑 OTP? → iMessage forward (iOS autofill)
          </div>
          <div style={{ color: "#f59e0b", paddingLeft: 48 }}>
            ├── 📦 Order/Bank? → iMessage forward
          </div>
          <div style={{ color: "#f59e0b", paddingLeft: 48 }}>
            ├── 🏷️ Promo/Ad? → Silenced completely
          </div>
          <div style={{ color: "#f59e0b", paddingLeft: 48 }}>
            └── 📬 Everything else → 3x daily digest
          </div>
          <div style={{ marginTop: 16, color: "#666" }}>
            ─────────────────────────────────────────
          </div>
          <div style={{ color: "#0088cc", marginTop: 8 }}>
            Telegram Bot → Chat with Poirot on-demand
          </div>
          <div style={{ color: "#0088cc", paddingLeft: 24 }}>
            "What did I miss?" → Instant triage response
          </div>
          <div style={{ marginTop: 16, color: "#666" }}>
            ─────────────────────────────────────────
          </div>
          <div style={{ color: "#af52de", marginTop: 8 }}>
            iMessage (BlueBubbles) → Receive all notifications
          </div>
          <div style={{ color: "#af52de", paddingLeft: 24 }}>
            OTPs → iOS autofill · Alerts · Digests
          </div>
        </div>
      </Section>

      {/* Live Demo */}
      <Section delay={600} loaded={loaded}>
        <SectionTitle>Live Demo Flow</SectionTitle>
        <div
          style={{
            marginTop: 32,
            background: "#111",
            borderRadius: 16,
            border: "1px solid #222",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px 20px",
              background: "#1a1a1a",
              borderBottom: "1px solid #222",
              fontSize: 12,
              color: "#666",
              fontFamily: "'Courier New', monospace",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 16 }}>🕵️</span> Poirot — Telegram Chat
          </div>
          <div style={{ padding: 20 }}>
            {demoFlow.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "10px 16px",
                    borderRadius:
                      msg.role === "user"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #25D366, #128C7E)"
                        : "#1e1e1e",
                    color: msg.role === "user" ? "#fff" : "#ccc",
                    fontSize: 13,
                    lineHeight: 1.6,
                    whiteSpace: "pre-line",
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  {msg.msg}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section delay={700} loaded={loaded}>
        <SectionTitle>Tech Stack</SectionTitle>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            marginTop: 32,
          }}
        >
          {techStack.map((t, i) => (
            <div
              key={i}
              style={{
                padding: "10px 18px",
                background: "#111",
                border: "1px solid #222",
                borderRadius: 8,
                fontSize: 13,
                fontFamily: "'Courier New', monospace",
              }}
            >
              <span style={{ color: "#25D366" }}>{t.label}</span>
              <span style={{ color: "#555" }}> — {t.detail}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Key Innovation */}
      <Section delay={800} loaded={loaded}>
        <SectionTitle>Why This Matters</SectionTitle>
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 16,
          }}
        >
          <InnoCard
            icon="⏱️"
            title="Time Reclaimed"
            desc="Stop scrolling through 200+ messages to find the 5 that matter. Poirot gives you a 30-second briefing instead of a 30-minute scroll."
          />
          <InnoCard
            icon="🔒"
            title="100% Private & Local"
            desc="Everything runs on your Mac. No cloud. No data leaves your device. OpenClaw gateway is loopback-only."
          />
          <InnoCard
            icon="🧠"
            title="Cross-Platform Intelligence"
            desc="Reads WhatsApp silently. Thinks via OpenClaw. Notifies on iMessage. Chats on Telegram. Each platform used for its strength."
          />
          <InnoCard
            icon="⚡"
            title="iOS Autofill Hack"
            desc="By forwarding OTPs to iMessage, iOS native autofill kicks in. No app switching. No copy-paste. Just tap."
          />
        </div>
      </Section>

      {/* Footer */}
      <div
        style={{
          padding: "60px 40px 40px",
          maxWidth: 900,
          margin: "0 auto",
          textAlign: "center",
          opacity: loaded ? 1 : 0,
          transition: "opacity 1.5s ease 1s",
        }}
      >
        <div
          style={{
            width: 60,
            height: 1,
            background: "#333",
            margin: "0 auto 24px",
          }}
        />
        <p
          style={{
            fontSize: 14,
            color: "#555",
            fontFamily: "'Courier New', monospace",
          }}
        >
          Built by Yashwanthi
        </p>
        <p
          style={{
            fontSize: 12,
            color: "#333",
            fontFamily: "'Courier New', monospace",
            marginTop: 8,
          }}
        >
          🕵️ "The little grey cells, they tell me everything."
        </p>
      </div>
    </div>
  );
};

const Tag = ({ text }) => (
  <span
    style={{
      padding: "6px 14px",
      fontSize: 12,
      fontFamily: "'Courier New', monospace",
      color: "#25D366",
      border: "1px solid rgba(37,211,102,0.3)",
      borderRadius: 20,
      letterSpacing: 0.5,
    }}
  >
    {text}
  </span>
);

const Section = ({ children, delay, loaded }) => (
  <div
    style={{
      padding: "48px 40px",
      maxWidth: 900,
      margin: "0 auto",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(20px)",
      transition: `all 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <h2
    style={{
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#555",
      fontFamily: "'Courier New', monospace",
      margin: 0,
      paddingBottom: 12,
      borderBottom: "1px solid #222",
    }}
  >
    {children}
  </h2>
);

const ProblemCard = ({ number, label }) => (
  <div
    style={{
      padding: 24,
      background: "#111",
      borderRadius: 12,
      border: "1px solid #1a1a1a",
    }}
  >
    <div
      style={{
        fontSize: 36,
        fontWeight: 700,
        color: "#e74c3c",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {number}
    </div>
    <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>{label}</div>
  </div>
);

const InnoCard = ({ icon, title, desc }) => (
  <div
    style={{
      padding: 24,
      background: "#111",
      borderRadius: 12,
      border: "1px solid #1a1a1a",
    }}
  >
    <span style={{ fontSize: 28 }}>{icon}</span>
    <div
      style={{
        fontSize: 15,
        fontWeight: 600,
        color: "#fff",
        marginTop: 12,
        fontFamily: "'Courier New', monospace",
      }}
    >
      {title}
    </div>
    <div style={{ fontSize: 13, color: "#777", marginTop: 8, lineHeight: 1.6 }}>
      {desc}
    </div>
  </div>
);

export default PoirotShowcase;
