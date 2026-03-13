import { useEffect, useRef, useCallback } from "react";

// ── Africa outline polygon [lng, lat] — single clean clockwise loop ─────────
const OUTLINE: [number, number][] = [
  [-5.6, 35.8], [-2.9, 35.3], [-1.3, 35.0],
  [1.0, 36.5], [3.0, 36.8], [5.5, 37.0], [8.0, 37.1],
  [9.8, 37.0], [10.5, 37.1], [11.0, 33.2], [12.5, 32.5],
  [15.0, 32.4], [20.0, 32.5], [23.0, 32.0], [25.0, 31.5],
  [27.5, 31.3], [29.5, 31.2], [32.5, 31.4],
  [34.2, 31.2], [34.8, 29.5], [32.6, 29.2], [32.3, 28.5],
  [33.8, 27.5], [35.0, 24.0], [35.5, 22.0], [36.9, 22.0],
  [37.0, 19.5], [38.5, 18.0], [39.5, 16.5], [40.5, 15.5],
  [42.5, 15.3],
  [43.0, 14.5], [43.5, 12.5], [43.3, 11.4], [45.0, 11.0],
  [47.0, 10.5], [48.5, 11.5], [50.5, 11.6], [51.3, 10.2],
  [50.8, 8.0], [49.0, 6.5], [47.5, 4.5], [46.0, 2.8],
  [44.5, 1.6], [42.5, 0.5], [41.8, -1.0], [41.5, -1.7],
  [40.5, -2.8], [40.2, -4.5], [39.3, -6.8], [39.5, -8.5],
  [40.5, -10.5], [40.3, -12.5], [40.6, -15.0], [35.8, -17.0],
  [35.5, -18.5], [35.0, -21.0], [35.3, -23.8], [35.5, -25.5],
  [34.5, -26.5], [33.0, -28.0],
  [32.8, -28.5], [32.0, -29.0], [30.9, -29.9], [29.5, -31.0],
  [28.0, -32.5], [27.0, -33.0], [26.0, -33.7], [24.0, -34.0],
  [22.0, -34.0], [20.5, -34.6], [19.5, -35.0], [18.5, -34.1],
  [17.8, -32.8], [18.3, -31.5], [17.5, -30.5],
  [16.5, -29.5], [15.5, -28.0], [14.9, -28.2], [13.5, -26.5],
  [12.5, -24.0], [12.0, -22.0], [11.7, -17.3], [12.0, -14.5],
  [12.5, -13.5], [12.3, -10.5], [13.0, -9.0], [12.3, -6.5],
  [12.0, -4.5], [11.3, -3.3], [9.5, -2.3], [9.2, -1.0],
  [9.4, 1.0], [9.8, 2.2], [9.6, 3.5], [8.7, 4.3],
  [7.0, 4.3], [5.0, 4.6], [3.5, 6.2], [2.7, 6.4],
  [1.2, 5.5], [0.0, 5.1], [-2.5, 5.0], [-5.0, 5.3],
  [-7.5, 4.4], [-8.5, 5.0], [-10.5, 6.5], [-11.5, 7.0],
  [-13.3, 8.5], [-15.0, 11.0], [-16.7, 12.3],
  [-17.0, 14.8], [-16.7, 16.0], [-17.1, 21.0], [-16.0, 21.0],
  [-13.1, 27.7], [-10.0, 29.4], [-8.7, 31.0], [-6.2, 34.0],
  [-5.6, 35.8],
];

// ── Madagascar outline [lng, lat] ───────────────────────────────────────────
const MADAGASCAR: [number, number][] = [
  [49.2, -12.0], [50.5, -15.0], [49.5, -17.0], [48.5, -20.0],
  [47.0, -23.5], [45.0, -25.5], [44.0, -25.0], [43.5, -22.5],
  [44.0, -20.0], [44.5, -17.5], [46.0, -15.5], [47.0, -13.5],
  [49.2, -12.0],
];

// ── All 54 African countries: [name, lng, lat, devCount] ────────────────────
interface CountryData {
  name: string;
  lng: number;
  lat: number;
  devs: number;
}

const COUNTRIES: CountryData[] = [
  // ── North Africa ────────────────────────────────────────────────
  { name: "Morocco", lng: -6.8, lat: 32.0, devs: 25634 },
  { name: "Algeria", lng: 2.6, lat: 28.0, devs: 17500 },
  { name: "Tunisia", lng: 9.5, lat: 34.0, devs: 7567 },
  { name: "Libya", lng: 17.2, lat: 27.0, devs: 4345 },
  { name: "Egypt", lng: 30.0, lat: 26.5, devs: 20805 },
  // ── Sahel / West-Central ────────────────────────────────────────
  { name: "Mauritania", lng: -10.5, lat: 20.3, devs: 2562 },
  { name: "Mali", lng: -2.0, lat: 17.6, devs: 135 },
  { name: "Niger", lng: 8.1, lat: 17.6, devs: 124 },
  { name: "Chad", lng: 18.7, lat: 15.5, devs: 415 },
  { name: "Sudan", lng: 30.2, lat: 16.0, devs: 145 },
  { name: "South Sudan", lng: 30.0, lat: 7.5, devs: 342 },
  { name: "Eritrea", lng: 39.8, lat: 15.5, devs: 458 },
  { name: "Djibouti", lng: 42.6, lat: 11.5, devs: 145 },
  { name: "Ethiopia", lng: 39.5, lat: 9.0, devs: 197 },
  { name: "Somalia", lng: 46.0, lat: 5.2, devs: 285 },
  // ── West Africa ─────────────────────────────────────────────────
  { name: "Senegal", lng: -14.5, lat: 14.5, devs: 130 },
  { name: "Gambia", lng: -15.4, lat: 13.5, devs: 153 },
  { name: "Guinea-Bissau", lng: -15.2, lat: 12.0, devs: 90 },
  { name: "Guinea", lng: -11.0, lat: 10.5, devs: 256 },
  { name: "Sierra Leone", lng: -11.8, lat: 8.5, devs: 45 },
  { name: "Liberia", lng: -9.5, lat: 6.5, devs: 186 },
  { name: "Ivory Coast", lng: -5.5, lat: 7.5, devs: 185 },
  { name: "Burkina Faso", lng: -1.5, lat: 12.3, devs: 130 },
  { name: "Ghana", lng: -1.2, lat: 7.9, devs: 210 },
  { name: "Togo", lng: 1.2, lat: 8.6, devs: 128 },
  { name: "Benin", lng: 2.3, lat: 9.3, devs: 132 },
  { name: "Nigeria", lng: 8.0, lat: 9.1, devs: 1520 },
  // ── Central Africa ──────────────────────────────────────────────
  { name: "Cameroon", lng: 12.3, lat: 5.9, devs: 95 },
  { name: "Eq. Guinea", lng: 10.3, lat: 1.7, devs: 8 },
  { name: "Gabon", lng: 11.6, lat: -0.8, devs: 22 },
  { name: "Congo", lng: 15.8, lat: -0.2, devs: 35 },
  { name: "DR Congo", lng: 23.7, lat: -2.9, devs: 65 },
  { name: "CAR", lng: 20.9, lat: 6.6, devs: 12 },
  // ── East Africa ─────────────────────────────────────────────────
  { name: "Uganda", lng: 32.3, lat: 1.4, devs: 110 },
  { name: "Kenya", lng: 37.9, lat: -0.0, devs: 340 },
  { name: "Rwanda", lng: 29.9, lat: -2.0, devs: 120 },
  { name: "Burundi", lng: 29.9, lat: -3.5, devs: 18 },
  { name: "Tanzania", lng: 34.9, lat: -6.4, devs: 145 },
  // ── Southern-Central Africa ─────────────────────────────────────
  { name: "Angola", lng: 17.9, lat: -12.3, devs: 55 },
  { name: "Zambia", lng: 27.8, lat: -13.1, devs: 45 },
  { name: "Malawi", lng: 34.3, lat: -13.3, devs: 30 },
  { name: "Mozambique", lng: 35.5, lat: -18.7, devs: 38 },
  { name: "Zimbabwe", lng: 29.9, lat: -19.0, devs: 55 },
  { name: "Botswana", lng: 24.7, lat: -22.3, devs: 35 },
  { name: "Namibia", lng: 18.5, lat: -22.0, devs: 28 },
  // ── Southern Africa ─────────────────────────────────────────────
  { name: "South Africa", lng: 25.0, lat: -29.0, devs: 450 },
  { name: "Eswatini", lng: 31.5, lat: -26.5, devs: 12 },
  { name: "Lesotho", lng: 28.6, lat: -29.6, devs: 10 },
  // ── Island nations (within map bounds) ──────────────────────────
  { name: "Madagascar", lng: 47.0, lat: -19.0, devs: 42 },
];

// ── Geographic bounds ──────────────────────────────────────────────────────
const LNG_MIN = -20, LNG_MAX = 52, LAT_MIN = -36, LAT_MAX = 38;

/** Equirectangular projection: geo → canvas pixel (aspect-ratio preserving) */
function project(lng: number, lat: number, W: number, H: number): [number, number] {
  const pad = Math.min(W, H) * 0.08;
  const geoW = LNG_MAX - LNG_MIN;
  const geoH = LAT_MAX - LAT_MIN;
  const availW = W - pad * 2;
  const availH = H - pad * 2;
  const scale = Math.min(availW / geoW, availH / geoH);
  const mapW = geoW * scale;
  const mapH = geoH * scale;
  const ofsX = (W - mapW) / 2;
  const ofsY = (H - mapH) / 2;
  const x = ofsX + ((lng - LNG_MIN) / geoW) * mapW;
  const y = ofsY + ((LAT_MAX - lat) / geoH) * mapH;
  return [x, y];
}

// ── Pre-compute connections between nearby countries ─────────────────────────
interface Connection {
  a: number;
  b: number;
  dashOffset: number;  // animated
  speed: number;
}

function buildConnections(): Connection[] {
  const maxGeoDist = 14; // degrees — connects neighbours
  const conns: Connection[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < COUNTRIES.length; i++) {
    const dists = COUNTRIES.map((c, j) => ({
      j,
      d: Math.hypot(c.lng - COUNTRIES[i].lng, c.lat - COUNTRIES[i].lat),
    }))
      .filter(e => e.j !== i && e.d < maxGeoDist)
      .sort((a, b) => a.d - b.d)
      .slice(0, 4); // max 4 connections per node
    for (const { j } of dists) {
      const k = `${Math.min(i, j)}-${Math.max(i, j)}`;
      if (!seen.has(k)) {
        seen.add(k);
        conns.push({
          a: i,
          b: j,
          dashOffset: Math.random() * 100,
          speed: 0.15 + Math.random() * 0.35,
        });
      }
    }
  }
  return conns;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────
const AfricaGlobe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const hoveredRef = useRef<number>(-1);

  const onMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  }, []);

  const onMouseLeave = useCallback(() => {
    mouseRef.current = null;
    hoveredRef.current = -1;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true })!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0, H = 0;
    let connections = buildConnections();

    // Projected points cache (rebuilt on resize)
    let projected: { x: number; y: number }[] = [];

    // ── Resize / setup ──────────────────────────────────────────────────
    function setup() {
      W = container!.clientWidth;
      H = container!.clientHeight;
      if (!W || !H) return;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Project all country positions
      projected = COUNTRIES.map(c => {
        const [x, y] = project(c.lng, c.lat, W, H);
        return { x, y };
      });

      connections = buildConnections();
    }

    // ── Hit-test: find closest country to mouse ────────────────────────
    function updateHover() {
      const m = mouseRef.current;
      if (!m) { hoveredRef.current = -1; return; }
      let closest = -1;
      let minD = 32; // 32px radius pick zone
      for (let i = 0; i < projected.length; i++) {
        const d = Math.hypot(projected[i].x - m.x, projected[i].y - m.y);
        if (d < minD) { minD = d; closest = i; }
      }
      hoveredRef.current = closest;
    }

    // ── Draw ─────────────────────────────────────────────────────────────
    let raf = 0;
    let time = 0;

    function draw() {
      raf = requestAnimationFrame(draw);
      time += 0.016;
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);
      updateHover();

      const hovered = hoveredRef.current;

      // 1 ── Continent fill (subtle radial gradient) ───────────────────
      function drawLandmass(coords: [number, number][]) {
        ctx.beginPath();
        const [ox, oy] = project(coords[0][0], coords[0][1], W, H);
        ctx.moveTo(ox, oy);
        for (let i = 1; i < coords.length; i++) {
          const [x, y] = project(coords[i][0], coords[i][1], W, H);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
      }

      const fillG = ctx.createRadialGradient(
        W * 0.5, H * 0.45, 0,
        W * 0.5, H * 0.45, Math.max(W, H) * 0.6,
      );
      fillG.addColorStop(0, "rgba(0, 70, 110, 0.45)");
      fillG.addColorStop(0.55, "rgba(0, 45, 80, 0.28)");
      fillG.addColorStop(1, "rgba(0, 22, 50, 0.12)");

      // Mainland
      drawLandmass(OUTLINE);
      ctx.fillStyle = fillG;
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 185, 255, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Madagascar
      drawLandmass(MADAGASCAR);
      ctx.fillStyle = fillG;
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 185, 255, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2 ── Animated dashed connections ────────────────────────────────
      ctx.lineWidth = 0.8;
      for (const conn of connections) {
        const pa = projected[conn.a];
        const pb = projected[conn.b];
        if (!pa || !pb) continue;

        conn.dashOffset += conn.speed;

        // Determine if this connection is linked to hovered country
        const isHighlighted = hovered === conn.a || hovered === conn.b;
        const baseAlpha = isHighlighted ? 0.5 : 0.14;
        const pulseAlpha = isHighlighted ? 0.15 : 0.06;
        const alpha = baseAlpha + Math.sin(time * 2 + conn.dashOffset) * pulseAlpha;

        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.lineDashOffset = -conn.dashOffset;
        ctx.strokeStyle = isHighlighted
          ? `rgba(56, 189, 248, ${alpha})`
          : `rgba(0, 185, 255, ${alpha})`;
        ctx.lineWidth = isHighlighted ? 1.2 : 0.7;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
        ctx.restore();
      }

      // 3 ── Travelling particles on connections ────────────────────────
      for (const conn of connections) {
        const pa = projected[conn.a];
        const pb = projected[conn.b];
        if (!pa || !pb) continue;

        const isHighlighted = hovered === conn.a || hovered === conn.b;
        // Particle position along the edge
        const t = (conn.dashOffset * 0.02) % 1;
        const px = pa.x + (pb.x - pa.x) * t;
        const py = pa.y + (pb.y - pa.y) * t;

        ctx.beginPath();
        ctx.arc(px, py, isHighlighted ? 1.6 : 1, 0, Math.PI * 2);
        ctx.fillStyle = isHighlighted
          ? "rgba(120, 235, 255, 0.9)"
          : "rgba(120, 235, 255, 0.45)";
        ctx.fill();
      }

      // 4 ── Country nodes ──────────────────────────────────────────────
      for (let i = 0; i < COUNTRIES.length; i++) {
        const c = COUNTRIES[i];
        const p = projected[i];
        if (!p) continue;

        const isHovered = hovered === i;
        const isConnectedToHovered = hovered >= 0 && connections.some(
          cn => (cn.a === hovered && cn.b === i) || (cn.b === hovered && cn.a === i),
        );
        const pulse = Math.sin(time * 2.5 + i * 0.7);

        // Size based on dev count (log scale)
        const baseR = 2 + Math.log10(Math.max(c.devs, 1)) * 1.8;
        const r = isHovered ? baseR * 1.6 : baseR;

        // Outer pulse ring (always visible, subtle)
        if (isHovered || isConnectedToHovered) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3 + pulse * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.2 + pulse * 0.1})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Inner halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 1.8, 0, Math.PI * 2);
        const haloAlpha = isHovered ? 0.3 : (0.08 + 0.04 * pulse);
        ctx.fillStyle = `rgba(0, 180, 255, ${haloAlpha})`;
        ctx.fill();

        // Core dot with glow
        ctx.save();
        if (isHovered || isConnectedToHovered) {
          ctx.shadowBlur = 18;
          ctx.shadowColor = "rgba(56, 220, 255, 0.9)";
        } else {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(0, 180, 255, 0.6)";
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        const coreAlpha = isHovered ? 1 : (0.7 + 0.2 * pulse);
        ctx.fillStyle = isHovered
          ? "rgba(180, 240, 255, 1)"
          : `rgba(80, 210, 255, ${coreAlpha})`;
        ctx.fill();
        ctx.restore();
      }

      // 5 ── Tooltip ────────────────────────────────────────────────────
      if (hovered >= 0) {
        const c = COUNTRIES[hovered];
        const p = projected[hovered];
        if (p) {
          const label = c.name;
          const devLabel = `${c.devs.toLocaleString()} developers`;

          ctx.font = "bold 13px Inter, system-ui, sans-serif";
          const nameW = ctx.measureText(label).width;
          ctx.font = "11px Inter, system-ui, sans-serif";
          const devW = ctx.measureText(devLabel).width;
          const boxW = Math.max(nameW, devW) + 24;
          const boxH = 48;
          const cornerR = 8;

          // Position tooltip above the node
          let tx = p.x - boxW / 2;
          let ty = p.y - boxH - 16;
          // Clamp to canvas
          if (tx < 6) tx = 6;
          if (tx + boxW > W - 6) tx = W - boxW - 6;
          if (ty < 6) ty = p.y + 20;

          // Tooltip background
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(tx, ty, boxW, boxH, cornerR);
          ctx.fillStyle = "rgba(8, 18, 38, 0.92)";
          ctx.fill();
          ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
          ctx.lineWidth = 1;
          ctx.stroke();

          // Country name
          ctx.font = "bold 13px Inter, system-ui, sans-serif";
          ctx.fillStyle = "rgba(220, 245, 255, 0.95)";
          ctx.textAlign = "left";
          ctx.textBaseline = "top";
          ctx.fillText(label, tx + 12, ty + 9);

          // Dev count
          ctx.font = "11px Inter, system-ui, sans-serif";
          ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
          ctx.fillText(devLabel, tx + 12, ty + 27);
          ctx.restore();
        }
      }
    }

    // ── Event listeners ─────────────────────────────────────────────────
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    // ── Mount ───────────────────────────────────────────────────────────
    setup();
    draw();

    const ro = new ResizeObserver(setup);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [onMouseMove, onMouseLeave]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ cursor: "crosshair" }}
      />
    </div>
  );
};

export default AfricaGlobe;
