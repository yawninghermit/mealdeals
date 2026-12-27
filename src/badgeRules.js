// Badges are worked out from what someone has actually done, never stored or sent
// by the browser, so there is nothing to fake and nothing to keep in sync.
export const BADGE_TRACKS = [
  { key: "posted", verb: "deals posted", tiers: [
    { at: 1, icon: "🍔", name: "First Find", text: "1st deal posted" },
    { at: 10, icon: "🔎", name: "Deal Hunter", text: "10 deals posted" },
    { at: 50, icon: "🔥", name: "On a Roll", text: "50 deals posted" },
    { at: 100, icon: "💯", name: "Century Club", text: "100 deals posted" },
    { at: 500, icon: "👑", name: "Deal Legend", text: "500 deals posted" },
  ] },
  { key: "checked", verb: "deals confirmed", tiers: [
    { at: 1, icon: "✅", name: "Fact Checker", text: "1st deal confirmed" },
    { at: 10, icon: "👀", name: "Eagle Eye", text: "10 deals confirmed" },
    { at: 50, icon: "🛡️", name: "Deal Guardian", text: "50 deals confirmed" },
    { at: 200, icon: "🏅", name: "Town Inspector", text: "200 deals confirmed" },
  ] },
  { key: "commented", verb: "comments", tiers: [
    { at: 1, icon: "💬", name: "Icebreaker", text: "1st comment" },
    { at: 25, icon: "🗣️", name: "Regular", text: "25 comments" },
    { at: 100, icon: "🎤", name: "Local Voice", text: "100 comments" },
  ] },
];

export const earnedBadges = (counts) =>
  BADGE_TRACKS.flatMap(t => t.tiers.filter(b => (counts?.[t.key] || 0) >= b.at));

// The best badge in each track, for small spaces such as the deal page.
export const topBadges = (counts) =>
  BADGE_TRACKS.map(t => t.tiers.filter(b => (counts?.[t.key] || 0) >= b.at).at(-1)).filter(Boolean);

export const newlyEarned = (before, after) => {
  const had = new Set(earnedBadges(before).map(b => b.name));
  return earnedBadges(after).filter(b => !had.has(b.name));
};

export async function fetchBadgeCounts(supabase, userId) {
  const head = { count: "exact", head: true };
  const [posted, checked, commented] = await Promise.all([
    supabase.from("deals").select("id", head).eq("user_id", userId),
    // Confirming your own deal doesn't count towards a badge.
    supabase.from("deal_confirmations").select("deal_id, deals!inner(user_id)", head)
      .eq("user_id", userId).neq("deals.user_id", userId),
    supabase.from("comments").select("id", head).eq("user_id", userId),
  ]);
  if (posted.error || checked.error || commented.error) return null;
  return { posted: posted.count || 0, checked: checked.count || 0, commented: commented.count || 0 };
}
