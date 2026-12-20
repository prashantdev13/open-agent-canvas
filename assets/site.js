async function loadBoardData() {
  const res = await fetch("data/board.json", { cache: "no-store" });
  return res.json();
}

async function fetchRepoPulse(repoSlug) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repoSlug}`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count ?? null,
      forks: data.forks_count ?? null,
      openIssues: data.open_issues_count ?? null
    };
  } catch {
    return null;
  }
}

function getRank(xp) {
  if (xp >= 500) return "Core Canvas";
  if (xp >= 250) return "Combo Maker";
  if (xp >= 100) return "Builder";
  return "Starter";
}

function renderStats(container, items, pulse = null) {
  const total = items.length;
  const done = items.filter(i => i.status === "done").length;
  const wip = items.filter(i => i.status === "wip").length;
  const open = items.filter(i => i.status === "open").length;
  const totalXp = items.reduce((sum, i) => sum + (Number(i.xp) || 0), 0);
  const starText = pulse && pulse.stars !== null ? `${pulse.stars} ★` : `${totalXp} XP`;

  container.innerHTML = `
    <div class="stat"><div class="muted">Completed</div><div class="num">${done}</div></div>
    <div class="stat"><div class="muted">In Progress</div><div class="num">${wip}</div></div>
    <div class="stat"><div class="muted">Open Slots</div><div class="num">${open}</div></div>
    <div class="stat"><div class="muted">Live Stars / XP</div><div class="num">${starText} · ${done}/${total}</div></div>
  `;
}

function makeShareText(item, repoUrl) {
  return `Unlocked "${item.badge}" (${item.progress}%) on open-agent-canvas — ${item.scope} [${item.folder}]. ★ Star & ship: ${repoUrl}`;
}
