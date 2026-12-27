import { BADGE_TRACKS, topBadges } from "./badgeRules";

export function BadgeShelf({ counts }) {
  if (!counts) return <div style={{ fontSize: 13, color: "var(--text-faint)" }}>Loading badges...</div>;
  return BADGE_TRACKS.map(track => {
    const count = counts[track.key] || 0;
    const next = track.tiers.find(b => b.at > count);
    return (
      <div key={track.key} style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>
          {count} {track.verb}{next ? ` · ${next.at - count} more for ${next.name}` : " · all earned!"}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))", gap: 8 }}>
          {track.tiers.map(b => {
            const earned = count >= b.at;
            return (
              <div key={b.name} aria-label={`${b.name}: ${b.text}, ${earned ? "earned" : "not earned yet"}`}
                style={{ textAlign: "center", padding: "10px 6px", borderRadius: 12,
                  border: `1px ${earned ? "solid var(--accent)" : "dashed var(--border)"}`,
                  background: earned ? "var(--accent-light)" : "transparent" }}>
                <div style={{ fontSize: 24, lineHeight: 1.2, ...(earned ? {} : { filter: "grayscale(1)", opacity: 0.4 }) }}>{b.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4, color: earned ? "var(--accent-dark)" : "var(--text-muted)" }}>{b.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{b.text}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  });
}

export function TopBadges({ counts }) {
  return topBadges(counts).map(b => (
    <span key={b.name} title={b.text} style={{ whiteSpace: "nowrap", fontWeight: 600, color: "var(--accent-dark)" }}>
      {" "}· {b.icon} {b.name}
    </span>
  ));
}

export function BadgeToast({ badge, onClose }) {
  if (!badge) return null;
  return (
    <div role="status" onClick={onClose}
      style={{ position: "fixed", left: 16, right: 16, bottom: 24, margin: "0 auto", maxWidth: 360, zIndex: 2000,
        display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14, cursor: "pointer",
        background: "var(--surface)", border: "2px solid var(--accent)", boxShadow: "0 8px 30px rgba(0,0,0,0.25)" }}>
      <span style={{ fontSize: 32 }}>{badge.icon}</span>
      <span style={{ textAlign: "left" }}>
        <span style={{ display: "block", fontSize: 12, color: "var(--text-muted)" }}>New badge earned!</span>
        <span style={{ display: "block", fontSize: 15, fontWeight: 700, color: "var(--text)" }}>{badge.name}</span>
        <span style={{ display: "block", fontSize: 12, color: "var(--text-muted)" }}>{badge.text}</span>
      </span>
    </div>
  );
}
