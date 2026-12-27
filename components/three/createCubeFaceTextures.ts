import * as THREE from "three";

const SIZE = 1024;

function makeCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  return canvas;
}

function drawWindowChrome(
  ctx: CanvasRenderingContext2D,
  filename: string,
  dark = true,
  accent = "#E8503A",
) {
  ctx.fillStyle = dark ? "#1C1917" : "#F3EFE9";
  ctx.fillRect(0, 0, SIZE, 84);
  ctx.fillStyle = dark ? "rgba(255,255,255,0.09)" : "rgba(23,20,18,0.09)";
  ctx.fillRect(0, 83, SIZE, 2);

  // macOS dots
  const dots = ["#E8503A", "#F59E0B", "#10B981"];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(48 + i * 32, 42, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Tab pill
  ctx.fillStyle = dark ? "#2A2523" : "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(156, 18, 360, 48, 12);
  ctx.fill();

  ctx.fillStyle = accent;
  ctx.fillRect(182, 62, 308, 4);

  ctx.fillStyle = dark ? "#F8FAFC" : "#171412";
  ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(filename, 184, 50);

  // Right live dot
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.arc(SIZE - 54, 42, 7, 0, Math.PI * 2);
  ctx.fill();
}

function toTexture(canvas: HTMLCanvasElement) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function drawDocuCheck(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#12100F";
  ctx.fillRect(0, 0, SIZE, SIZE);

  const glow = ctx.createRadialGradient(840, 220, 30, 840, 220, 560);
  glow.addColorStop(0, "rgba(232,80,58,0.28)");
  glow.addColorStop(1, "rgba(18,16,15,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);

  drawWindowChrome(ctx, "docucheck.service.ts", true, "#E8503A");

  ctx.fillStyle = "#FF8A75";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("01 · FLAGSHIP AI PLATFORM", 64, 152);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 76px system-ui, -apple-system, sans-serif";
  ctx.fillText("DocuCheck", 64, 236);

  ctx.fillStyle = "#B8AEA7";
  ctx.font = "400 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Hybrid AI & Deterministic Verification", 64, 286);

  // Code snippet block
  ctx.fillStyle = "#1B1816";
  ctx.beginPath();
  ctx.roundRect(64, 336, 896, 360, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const codeRows = [
    ["const ", "safe = ", "maskAadhaar", "(fileBuffer)"],
    ["await ", "validateMagicBytes", "(safe)"],
    ["const ", "rules = ", "runRuleEngine", "(safe)"],
    ["const ", "ai = await ", "geminiFailover", "(safe)"],
    ["return ", "DocSchema", ".parse({ ...rules, ...ai })"],
  ];

  ctx.font = "500 26px ui-monospace, SFMono-Regular, monospace";
  codeRows.forEach((parts, i) => {
    const y = 414 + i * 58;
    ctx.fillStyle = "#5B524C";
    ctx.fillText(`0${i + 1}`, 96, y);
    let x = 156;
    parts.forEach((txt, pIdx) => {
      ctx.fillStyle =
        pIdx === 0 ? "#F472B6" : pIdx === 2 ? "#FDBA74" : "#E5DFDA";
      ctx.fillText(txt, x, y);
      x += ctx.measureText(txt).width;
    });
  });

  // Bottom KPI cards
  const stats = [
    { val: "65", lbl: "AUTOMATED TESTS", col: "#FF8A75" },
    { val: "24h", lbl: "AUTO RETENTION", col: "#6EE7B7" },
    { val: "EN/HI", lbl: "GUIDANCE", col: "#FDBA74" },
  ];
  stats.forEach((s, i) => {
    const bx = 64 + i * 308;
    ctx.fillStyle = "#1D1917";
    ctx.beginPath();
    ctx.roundRect(bx, 748, 280, 178, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.stroke();
    ctx.fillStyle = s.col;
    ctx.font = "700 58px system-ui, -apple-system, sans-serif";
    ctx.fillText(s.val, bx + 32, 836);
    ctx.fillStyle = "#A79B93";
    ctx.font = "600 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(s.lbl, bx + 32, 886);
  });

  return toTexture(canvas);
}

function drawHireLens(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bg.addColorStop(0, "#E8503A");
  bg.addColorStop(0.6, "#C8422B");
  bg.addColorStop(1, "#8D2A1A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle top chrome strip
  ctx.fillStyle = "rgba(23,20,18,0.22)";
  ctx.fillRect(0, 0, SIZE, 84);
  ["#FFFFFF", "#FED7AA", "#FDBA74"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(48 + i * 32, 42, 9, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("hirelens.api.ts", 168, 50);

  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("02 · AI INTERVIEW PLATFORM", 64, 156);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 82px system-ui, -apple-system, sans-serif";
  ctx.fillText("HireLens AI", 64, 246);

  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = "400 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("Resume Parsing & 7-Day Prep Roadmaps", 64, 300);

  const features = [
    ["01", "Resume vs JD Analysis", "Gemini API"],
    ["02", "Skill Extraction Engine", "Structured"],
    ["03", "JWT Auth & REST APIs", "Secured"],
    ["04", "Personalized Q&A Plans", "7-Day Cycle"],
  ];

  features.forEach(([num, title, badge], i) => {
    const y = 376 + i * 118;
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.roundRect(64, y, 896, 94, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#FED7AA";
    ctx.font = "700 22px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(num!, 98, y + 56);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 32px system-ui, -apple-system, sans-serif";
    ctx.fillText(title!, 162, y + 58);

    ctx.fillStyle = "#171412";
    ctx.beginPath();
    ctx.roundRect(746, y + 25, 184, 44, 12);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(badge!, 776, y + 54);
  });

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("React.js · Node.js · Express · MongoDB · Gemini", 64, 932);

  return toTexture(canvas);
}

function drawLoopLearn(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bg.addColorStop(0, "#175B51");
  bg.addColorStop(1, "#0B2E29");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, SIZE, 84);
  ["#E8503A", "#F59E0B", "#6EE7B7"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(48 + i * 32, 42, 9, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = "#ECFDF5";
  ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("spaced-repetition.ts", 168, 50);

  ctx.fillStyle = "#6EE7B7";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("03 · LEARNING PLATFORM", 64, 156);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 84px system-ui, -apple-system, sans-serif";
  ctx.fillText("Loop Learn", 64, 246);

  ctx.fillStyle = "#CBE3DE";
  ctx.font = "400 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("Coding Problem Revision Scheduler", 64, 300);

  // 4-11-21 Big visual cards
  const cycles = [
    { d: "4d", lbl: "FIRST RECALL", bg: "rgba(110,231,183,0.18)" },
    { d: "11d", lbl: "DEEPEN", bg: "rgba(255,255,255,0.12)" },
    { d: "21d", lbl: "MASTERY", bg: "rgba(232,80,58,0.28)" },
  ];
  cycles.forEach((c, i) => {
    const bx = 64 + i * 308;
    ctx.fillStyle = c.bg;
    ctx.beginPath();
    ctx.roundRect(bx, 396, 280, 290, 26);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 94px system-ui, -apple-system, sans-serif";
    ctx.fillText(c.d, bx + 42, 548);
    ctx.fillStyle = "#D1FAE5";
    ctx.font = "600 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(c.lbl, bx + 42, 622);
  });

  // Footer console pill
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.roundRect(64, 760, 896, 152, 22);
  ctx.fill();
  ctx.fillStyle = "#6EE7B7";
  ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("● PERSISTENT LOCAL STORAGE", 104, 822);
  ctx.fillStyle = "#F0FDFA";
  ctx.font = "500 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Smart revision reminders · React · SCSS", 104, 872);

  return toTexture(canvas);
}

function drawStack(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#FAF7F2";
  ctx.fillRect(0, 0, SIZE, SIZE);

  drawWindowChrome(ctx, "tech-stack.json", false, "#B85D2B");

  ctx.fillStyle = "#B85D2B";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("CORE ENGINEERING STACK", 64, 152);

  ctx.fillStyle = "#171412";
  ctx.font = "700 72px system-ui, -apple-system, sans-serif";
  ctx.fillText("Full-Stack + AI", 64, 232);

  const groups: [string, string[]][] = [
    ["LANGUAGES", ["C", "Java", "JavaScript", "Python", "SQL"]],
    ["FRONTEND", ["React.js", "HTML5", "CSS3", "SASS", "Bootstrap"]],
    ["BACKEND", ["Node.js", "Express.js", "REST APIs", "JWT"]],
    ["AI & DATA", ["Gemini API", "LLMs", "MySQL", "MongoDB"]],
  ];

  groups.forEach(([title, items], gi) => {
    const gy = 304 + gi * 158;
    ctx.fillStyle = "#6E645C";
    ctx.font = "700 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(title, 64, gy + 24);

    let x = 64;
    ctx.font = "600 24px system-ui, -apple-system, sans-serif";
    items.forEach((item) => {
      const w = ctx.measureText(item).width + 44;
      ctx.fillStyle = gi === 3 ? "#171412" : "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(x, gy + 44, w, 62, 16);
      ctx.fill();
      ctx.strokeStyle = gi === 3 ? "#E8503A" : "rgba(23,20,18,0.12)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = gi === 3 ? "#FFFFFF" : "#171412";
      ctx.fillText(item, x + 22, gy + 84);
      x += w + 16;
    });
  });

  return toTexture(canvas);
}

function drawMetrics(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#151210";
  ctx.fillRect(0, 0, SIZE, SIZE);

  drawWindowChrome(ctx, "metrics.verified.ts", true, "#E8503A");

  ctx.fillStyle = "#FF8A75";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("VERIFIED HIGHLIGHTS", 64, 152);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 68px system-ui, -apple-system, sans-serif";
  ctx.fillText("Proof & Honors", 64, 228);

  const tiles = [
    { val: "8.46", sub: "MCA CGPA / 10", note: "First Div. Honours", col: "#FF8A75" },
    { val: "200+", sub: "LEETCODE DSA", note: "Algorithms & OOP", col: "#6EE7B7" },
    { val: "100%", sub: "AKTU WAIVER", note: "Full Tuition Merit", col: "#FDBA74" },
    { val: "TCS", sub: "DIGITAL QUAL.", note: "Via TCS NQT", col: "#93C5FD" },
  ];

  tiles.forEach((tile, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = 64 + col * 462;
    const by = 296 + row * 310;

    ctx.fillStyle = "#201C1A";
    ctx.beginPath();
    ctx.roundRect(bx, by, 434, 280, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = tile.col;
    ctx.font = "700 104px system-ui, -apple-system, sans-serif";
    ctx.fillText(tile.val, bx + 42, by + 132);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(tile.sub, bx + 42, by + 194);

    ctx.fillStyle = "#A79B93";
    ctx.font = "400 24px system-ui, -apple-system, sans-serif";
    ctx.fillText(tile.note, bx + 42, by + 236);
  });

  return toTexture(canvas);
}

function drawContact(): THREE.CanvasTexture {
  const canvas = makeCanvas();
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bg.addColorStop(0, "#E8503A");
  bg.addColorStop(1, "#A83320");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "700 26px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("OPEN TO OPPORTUNITIES", 80, 230);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 92px system-ui, -apple-system, sans-serif";
  ctx.fillText("Shiva", 80, 360);
  ctx.fillText("Kasaudhan", 80, 456);

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "400 34px system-ui, -apple-system, sans-serif";
  ctx.fillText("Full-Stack & AI Application Developer", 80, 536);

  ctx.fillStyle = "#171412";
  ctx.beginPath();
  ctx.roundRect(80, 628, 864, 128, 28);
  ctx.fill();
  ctx.fillStyle = "#FF8A75";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("EMAIL DIRECTLY", 124, 678);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 34px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("shivakasaudhan817@gmail.com", 124, 724);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 24px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("Gurgaon, Haryana, India", 80, 848);

  return toTexture(canvas);
}

export function createCubeFaceTextures(): Record<string, THREE.CanvasTexture> {
  return {
    docucheck: drawDocuCheck(),
    hirelens: drawHireLens(),
    looplearn: drawLoopLearn(),
    stack: drawStack(),
    metrics: drawMetrics(),
    contact: drawContact(),
  };
}
