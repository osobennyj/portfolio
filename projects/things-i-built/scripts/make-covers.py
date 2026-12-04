"""Generate project covers (SVG -> PNG) in the site's generated-cover style:
accent gradient, faint grid, a price line and a mono title. Needs rsvg-convert.
Usage: python3 scripts/make-covers.py
Illustrations only: lines and markers are decorative, not real market data."""
import random, subprocess, pathlib

W, H = 1280, 720
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "projects"
TEAL, GREEN, RED = "#2dd4bf", "#4ade80", "#f87171"

def sparkline(seed, points=24):
    state = 7
    for ch in seed:
        state = (state * 31 + ord(ch)) & 0xFFFFFFFF
    value, out = 50.0, []
    for _ in range(points):
        state = (state * 1664525 + 1013904223) & 0xFFFFFFFF
        value = min(88, max(12, value + ((state % 1000) / 1000 - 0.45) * 22))
        out.append(value)
    return out

def frame(title, c1, c2, stroke, body):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{c1}" stop-opacity=".35"/><stop offset=".5" stop-color="{c2}" stop-opacity=".10"/><stop offset="1" stop-color="{c2}" stop-opacity="0"/>
  </linearGradient>
  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".06"/></pattern>
</defs>
<rect width="{W}" height="{H}" fill="#111113"/><rect width="{W}" height="{H}" fill="url(#bg)"/><rect width="{W}" height="{H}" fill="url(#grid)"/>
<circle cx="64" cy="66" r="8" fill="{stroke}" fill-opacity=".85"/>
<text x="86" y="73" fill="#fafafa" fill-opacity=".72" font-family="DejaVu Sans Mono, monospace" font-size="24" letter-spacing="5">{title}</text>
{body}
</svg>'''

def line(vals, x0, x1, top, bot, width, color, opacity=1):
    n = len(vals)
    pts = " ".join(f"{x0+(x1-x0)*i/(n-1):.1f},{bot-(bot-top)*(v-12)/76:.1f}" for i, v in enumerate(vals))
    return f'<polyline points="{pts}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linejoin="round" stroke-linecap="round" stroke-opacity="{opacity}"/>', pts

def grid_bot():
    """Amber cover: a price path through a 5-level grid. Fills sit exactly where the line crosses
    a level: crossing downward = buy, crossing upward = sell. Five of each."""
    x0, x1, top, bot = 0, W, 250, 640
    levels = [28, 39, 50, 61, 72]
    ly = lambda lv: bot - (bot - top) * (lv - 12) / 76

    def crossings(vals):
        res = []
        for i in range(1, len(vals)):
            a, b = vals[i - 1], vals[i]
            for lv in levels:
                if (a - lv) * (b - lv) < 0:
                    res.append((i - 1 + (lv - a) / (b - a), lv, "buy" if b < a else "sell"))
        return res

    # Designed swings (turning points every 4 steps), noise only away from the levels.
    knots = [55.5, 44.3, 33.2, 56.6, 66.3, 55.6, 44.5, 56.7, 45.3, 58.2]
    rnd = random.Random(3)
    vals = []
    for k in range(len(knots) - 1):
        for j in range(4):
            base = knots[k] + (knots[k + 1] - knots[k]) * j / 4
            near = min(abs(base - l) for l in levels) < 2.6
            vals.append(base + (0 if near else rnd.gauss(0, 1.6)))
    vals.append(knots[-1])
    cr = crossings(vals)
    assert len(cr) == 10 and sum(1 for c in cr if c[2] == "buy") == 5, cr

    n = len(vals)
    xs = lambda t: x0 + (x1 - x0) * t / (n - 1)
    out = [f'<line x1="0" x2="{W}" y1="{ly(l):.1f}" y2="{ly(l):.1f}" stroke="#fcd34d" stroke-opacity=".28" stroke-dasharray="6 9"/>' for l in levels]
    path_svg, _ = line(vals, x0, x1, top, bot, 5, "#fcd34d")
    out.append(path_svg)
    for t, lv, side in cr:
        cx, cy = xs(t), ly(lv)
        buy = side == "buy"
        col, d = (GREEN if buy else RED), (-1 if buy else 1)
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="21" fill="{col}" fill-opacity=".25"/>')
        out.append(f'<polygon points="{cx:.1f},{cy+13*d:.1f} {cx-12:.1f},{cy-10*d:.1f} {cx+12:.1f},{cy-10*d:.1f}" fill="{col}"/>')
    out.append(f'<polygon points="64,664 52,682 76,682" fill="{GREEN}"/><text x="90" y="681" fill="#fafafa" fill-opacity=".7" font-family="DejaVu Sans, sans-serif" font-size="22">Buy filled</text>')
    out.append(f'<polygon points="252,682 240,664 264,664" fill="{RED}"/><text x="278" y="681" fill="#fafafa" fill-opacity=".7" font-family="DejaVu Sans, sans-serif" font-size="22">Sell filled</text>')
    return frame("PERPETUAL GRID BOT", "#fcd34d", "#f97316", "#fcd34d", "\n".join(out))

def funding_radar():
    # Same look as the generated cover (teal): funding lines on a few venues and a spread highlight.
    x0, x1, top, bot = 0, W, 250, 640
    a = sparkline("funding-rate-radar", 40)
    rnd = random.Random(3)
    b = [min(88, max(12, v + rnd.gauss(0, 7) - 6)) for v in a]
    c = [min(88, max(12, v + rnd.gauss(0, 7) + 9)) for v in a]
    out = []
    la, _ = line(c, x0, x1, top, bot, 3, "#38bdf8", .7)
    lb, _ = line(b, x0, x1, top, bot, 3, "#a78bfa", .7)
    lm, pts = line(a, x0, x1, top, bot, 5, "#5eead4")
    out += [la, lb, lm]
    # spread marker: vertical bar between the highest and lowest venue at the widest point
    gaps = [abs(c[i] - b[i]) for i in range(len(a))]
    i = gaps.index(max(gaps)); xx = (x1 - x0) * i / (len(a) - 1)
    y = lambda v: bot - (bot - top) * (v - 12) / 76
    out.append(f'<line x1="{xx:.1f}" x2="{xx:.1f}" y1="{y(c[i]):.1f}" y2="{y(b[i]):.1f}" stroke="#fafafa" stroke-opacity=".75" stroke-width="3" stroke-dasharray="4 6"/>')
    for v, col in ((c[i], "#38bdf8"), (b[i], "#a78bfa")):
        out.append(f'<circle cx="{xx:.1f}" cy="{y(v):.1f}" r="11" fill="{col}"/>')
    out.append(f'<rect x="{xx+18:.1f}" y="{(y(c[i])+y(b[i]))/2-18:.1f}" width="150" height="36" rx="18" fill="#09090b" fill-opacity=".85"/>')
    out.append(f'<text x="{xx+36:.1f}" y="{(y(c[i])+y(b[i]))/2+8:.1f}" fill="#fafafa" fill-opacity=".85" font-family="DejaVu Sans Mono, monospace" font-size="24" letter-spacing="2">SPREAD</text>')
    for k, (name, col) in enumerate((("Venue A", "#38bdf8"), ("Venue B", "#a78bfa"), ("Venue C", "#5eead4"))):
        x = 64 + k * 190
        out.append(f'<circle cx="{x}" cy="674" r="8" fill="{col}"/><text x="{x+20}" y="681" fill="#fafafa" fill-opacity=".7" font-family="DejaVu Sans, sans-serif" font-size="22">{name}</text>')
    return frame("FUNDING RATE RADAR", "#2dd4bf", "#10b981", "#5eead4", "\n".join(out))

def discipline_calendar():
    # Site colours: teal-to-sky gradient, zinc cells, muted green/red days, one selected day.
    rnd = random.Random(12)
    out = []
    cols, rows = 7, 5
    cw, ch, gap = 120, 76, 12
    x0 = (W - (cols * cw + (cols - 1) * gap)) // 2
    y0 = 150
    sel = (3, 2)
    for r in range(rows):
        for c in range(cols):
            x, y = x0 + c * (cw + gap), y0 + r * (ch + gap)
            roll = rnd.random()
            if c >= 5:
                fill, stroke, op = "#111113", "#2a2a2f", .9
            elif roll < 0.58:
                fill, stroke, op = "#0f3a2c", GREEN, .85
            elif roll < 0.8:
                fill, stroke, op = "#4a1620", RED, .85
            else:
                fill, stroke, op = "#111113", "#3a3a41", .9
            width = 2
            if (c, r) == sel:
                fill, stroke, width = "#111113", TEAL, 5
            out.append(f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="14" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-opacity=".55" stroke-width="{width}"/>')
    out.append(f'<rect x="64" y="{H-58}" width="18" height="18" rx="5" fill="#0f3a2c" stroke="{GREEN}"/><text x="92" y="{H-43}" fill="#fafafa" fill-opacity=".7" font-family="DejaVu Sans, sans-serif" font-size="22">By plan</text>')
    out.append(f'<rect x="230" y="{H-58}" width="18" height="18" rx="5" fill="#4a1620" stroke="{RED}"/><text x="258" y="{H-43}" fill="#fafafa" fill-opacity=".7" font-family="DejaVu Sans, sans-serif" font-size="22">Off plan</text>')
    return frame("DISCIPLINE CALENDAR", "#38bdf8", "#2dd4bf", TEAL, "\n".join(out))

def telegram_alerts():
    # Violet cover: a column of alert bubbles, one of them a warning. Abstract text lines only, no real messages.
    out = []
    specs = [(64, 150, 640, "#c4b5fd", 2), (140, 290, 700, "#c4b5fd", 3), (64, 460, 600, "#fbbf24", 2), (140, 580, 560, "#c4b5fd", 1)]
    for x, y, w, color, lines in specs:
        h = 44 + lines * 30
        out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#111113" fill-opacity=".92" stroke="{color}" stroke-opacity=".5" stroke-width="2"/>')
        out.append(f'<rect x="{x+28}" y="{y+22}" width="150" height="12" rx="6" fill="{color}" fill-opacity=".9"/>')
        for i in range(lines):
            lw = w - 90 - (i * 70)
            out.append(f'<rect x="{x+28}" y="{y+52+i*30}" width="{lw}" height="10" rx="5" fill="#fafafa" fill-opacity=".22"/>')
    out.append(f'<circle cx="{W-150}" cy="210" r="46" fill="#a78bfa" fill-opacity=".18" stroke="#c4b5fd" stroke-opacity=".6" stroke-width="3"/>')
    out.append(f'<path d="M{W-150-16} 222 h32 l-5 -8 v-18 a11 11 0 0 0 -22 0 v18 z M{W-150-6} 230 a6 6 0 0 0 12 0" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    return frame("TELEGRAM ALERTS", "#a78bfa", "#8b5cf6", "#c4b5fd", "\n".join(out))

def clipper():
    # Amber cover: a long timeline with five picked moments and a square clip frame. Abstract, no real video.
    out = []
    out.append(f'<rect x="64" y="200" width="640" height="46" rx="10" fill="#fafafa" fill-opacity=".10" stroke="#fafafa" stroke-opacity=".25" stroke-width="2"/>')
    for x, w in ((110, 46), (230, 60), (360, 40), (470, 70), (590, 44)):
        out.append(f'<rect x="{x}" y="200" width="{w}" height="46" rx="8" fill="#fbbf24" fill-opacity=".9"/>')
        out.append(f'<path d="M{x+w/2} 262 v70" stroke="#fbbf24" stroke-opacity=".6" stroke-width="3" stroke-dasharray="6 6"/>')
    for i, x in enumerate((64, 168, 272, 376, 480)):
        out.append(f'<rect x="{x}" y="340" width="88" height="88" rx="14" fill="#111113" fill-opacity=".92" stroke="#fbbf24" stroke-opacity=".55" stroke-width="2"/>')
        out.append(f'<rect x="{x+14}" y="{356}" width="60" height="9" rx="4" fill="#fbbf24"/><rect x="{x+14}" y="{376}" width="46" height="7" rx="3" fill="#fafafa" fill-opacity=".3"/>')
    out.append(f'<rect x="820" y="130" width="380" height="380" rx="24" fill="#0b0b0d" stroke="#fbbf24" stroke-opacity=".6" stroke-width="3"/>')
    out.append(f'<rect x="852" y="164" width="230" height="22" rx="8" fill="#fbbf24"/><rect x="852" y="198" width="160" height="14" rx="6" fill="#fafafa" fill-opacity=".5"/>')
    out.append(f'<rect x="852" y="236" width="316" height="170" rx="12" fill="#fafafa" fill-opacity=".10"/><path d="M984 296 l40 20 l-40 20 z" fill="#fbbf24"/>')
    out.append(f'<rect x="852" y="428" width="316" height="14" rx="7" fill="#fafafa" fill-opacity=".35"/><rect x="852" y="456" width="150" height="6" rx="3" fill="#fbbf24"/>')
    return frame("CLIPPER", "#fbbf24", "#f59e0b", "#fbbf24", "\n".join(out))

for slug, svg in (("grid-bot", grid_bot()), ("funding-rate-radar", funding_radar()), ("discipline-calendar", discipline_calendar()), ("telegram-alerts", telegram_alerts()), ("clipper", clipper())):
    d = OUT / slug; d.mkdir(parents=True, exist_ok=True)
    s = d / "cover.svg"; s.write_text(svg, encoding="utf-8")
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), str(s), "-o", str(d / "cover-v3.png")], check=True)
    s.unlink(); print("wrote", d / "cover-v3.png")
