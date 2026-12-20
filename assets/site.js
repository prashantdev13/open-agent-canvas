async function loadBoardData() {
  const res = await fetch("data/board.json", { cache: "no-store" });
  return res.json();
}

function renderStats(container, items) {
  const total = items.length;
  const done = items.filter(i => i.status === "done").length;
  const wip = items.filter(i => i.status === "wip").length;
  const open = items.filter(i => i.status === "open").length;
  const activeBuilders = new Set(items.filter(i => i.contributor !== "unclaimed").map(i => i.contributor)).size;

  container.innerHTML = `
    <div class="stat"><div class="muted">Completed</div><div class="num">${done}</div></div>
    <div class="stat"><div class="muted">In Progress</div><div class="num">${wip}</div></div>
    <div class="stat"><div class="muted">Open Slots</div><div class="num">${open}</div></div>
    <div class="stat"><div class="muted">Active Builders / Total Tasks</div><div class="num">${activeBuilders} / ${total}</div></div>
  `;
}
