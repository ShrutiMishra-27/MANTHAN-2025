// utils/parseGuidelines.js
export function parseGuidelines(text) {
  const sections = text.split(
    /(?=National Hackathon Guidelines:|KURUKSHETRA|GIGABIT|STRATEGEM|PRAYOG|AnimateX)/i
  );

  const events = {};

  sections.forEach((sec) => {
    const lines = sec.trim().split("\n").map((l) => l.trim()).filter(Boolean);

    if (lines.length === 0) return;

    let title = lines[0];
    let rules = lines.slice(1);

    if (title.toLowerCase().includes("hackathon")) title = "National Hackathon";
    if (title.toLowerCase().includes("kurukshetra")) title = "Kurukshetra (LAN Gaming)";
    if (title.toLowerCase().includes("gigabit")) title = "Gigabit (Programming)";
    if (title.toLowerCase().includes("strategem")) title = "Strategem (Business Planning)";
    if (title.toLowerCase().includes("prayog")) title = "Prayog (Model Making)";
    if (title.toLowerCase().includes("animatex")) title = "AnimateX (Design)";

    events[title] = { title, rules };
  });

  return events;
}
