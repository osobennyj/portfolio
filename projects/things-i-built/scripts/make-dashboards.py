"""Illustrations of the two grid bot dashboards (SVG -> PNG), drawn in the style of the real pages with RANDOM numbers.
Needs rsvg-convert. Usage: python3 scripts/make-dashboards.py
Output: public/projects/grid-bot/dashboard-live-v1.png and dashboard-public-v1.png (1280x800 each)."""
import random, subprocess, pathlib

W, H = 1280, 800
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "projects" / "grid-bot"
BG, CARD, INK, MUTE, LINE = "#10151c", "#171e27", "#e8edf3", "#93a0b1", "#263140"
OK, WARN, BAD, ACCENT = "#3ecf9b", "#f0b34a", "#ff6b6b", "#6ea0ff"
FONT = "DejaVu Sans, sans-serif"

def t(x, y, s, size=18, fill=INK, weight=400, anchor="start", mono=False):
    fam = "DejaVu Sans Mono, monospace" if mono else FONT
    return f'<text x="{x}" y="{y}" fill="{fill}" font-family="{fam}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">{s}</text>'

def card(x, y, w, h, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{CARD}" stroke="{LINE}" {extra}/>'

def chrome(url):
    return (f'<rect width="{W}" height="{H}" fill="{BG}"/>'
            f'<rect width="{W}" height="46" fill="#0c1016"/><line x1="0" x2="{W}" y1="46" y2="46" stroke="{LINE}"/>'
            f'<circle cx="26" cy="23" r="6" fill="#ff6b6b" opacity=".8"/><circle cx="48" cy="23" r="6" fill="#f0b34a" opacity=".8"/><circle cx="70" cy="23" r="6" fill="#3ecf9b" opacity=".8"/>'
            f'<rect x="110" y="9" width="520" height="28" rx="14" fill="{CARD}" stroke="{LINE}"/>' + t(130, 29, url, 14, MUTE, mono=True))

def metric(x, y, label, value, color=INK, sub=None):
    s = t(x, y, label, 13, MUTE) + t(x, y + 32, value, 26, color, 650)
    if sub: s += t(x, y + 54, sub, 13, MUTE)
    return s

def live():
    rnd = random.Random(21)
    out = [chrome("http://127.0.0.1:8765")]
    out.append(t(32, 92, 'Grid 1 · long · XYZ-PERP', 26, INK, 650))
    # state
    out.append(card(32, 112, 680, 84))
    out.append(f'<circle cx="62" cy="154" r="8" fill="{OK}"/>' + t(84, 152, "Running", 26, OK, 700) + t(84, 178, "9 orders resting. Last update 3 seconds ago.", 14, MUTE))
    # figures
    out.append(card(32, 210, 680, 96))
    for i, (l, v, c) in enumerate((("Net total, USDT", "+4.73", OK), ("Realised", "+4.55", OK), ("Unrealised", "+0.18", OK), ("Completed cycles", "15", INK))):
        out.append(metric(56 + i * 165, 238, l, v, c))
    out.append(card(32, 320, 680, 120))
    for i, (l, v, sub) in enumerate((("Price now", "101.84", None), ("Stop", "86.00", "15.6% from price"), ("Liquidation (exchange)", "71.40", "29.9% from price"), ("Position, $XYZ", "0.35", "orders resting: 9"))):
        out.append(metric(56 + i * 165, 348, l, v, INK, sub))
    # events
    out.append(card(32, 454, 680, 200))
    out.append(t(56, 486, "Latest events", 14, MUTE))
    for i, (txt, ts) in enumerate((("Sell filled: 0.05 at 104.00", "14:02:11"), ("Buy placed: 0.05 at 102.00", "14:02:12"), ("Buy filled: 0.05 at 100.00", "12:47:03"), ("Sell placed: 0.05 at 102.00", "12:47:04"), ("Sell filled: 0.05 at 102.00", "11:18:40"))):
        y = 518 + i * 28
        out.append(t(56, y, txt, 15, INK, 500) + t(56 + 290, y, "· " + ts, 15, MUTE))
    out.append(card(32, 668, 680, 94))
    out.append(t(56, 698, "Money", 14, MUTE) + t(56, 726, "Fees 0.52   ·   Volume traded 520.30   ·   Funding 0.00 (none found)", 15, INK))
    out.append(t(56, 750, "Shown only: control and stopping happen from the command line.", 13, MUTE))
    # levels table
    out.append(card(740, 112, 508, 650))
    out.append(t(764, 144, "Grid levels", 14, MUTE))
    price = 101.84
    rows = [(110 - 2 * i, None) for i in range(11)]
    rows = [(p, "sell" if p > price else "buy") for p, _ in rows]
    rows.append((86.00, "STOP")); rows.append((price, "NOW"))
    rows.sort(key=lambda r: -r[0])
    y = 178
    for p, kind in rows:
        if kind == "NOW":
            out.append(f'<rect x="752" y="{y-20}" width="484" height="38" rx="8" fill="{LINE}"/>')
            out.append(t(764, y + 4, f"{p:.2f}", 17, INK, 700) + t(1220, y + 4, "price now", 16, INK, 700, "end"))
        elif kind == "STOP":
            out.append(f'<line x1="752" x2="1236" y1="{y-20}" y2="{y-20}" stroke="{LINE}"/>')
            out.append(t(764, y + 4, f"{p:.2f}", 17, BAD, 650) + t(1220, y + 4, "STOP", 16, BAD, 650, "end"))
        else:
            out.append(f'<line x1="752" x2="1236" y1="{y-20}" y2="{y-20}" stroke="{LINE}"/>')
            out.append(t(764, y + 4, f"{p:.2f}", 17, INK))
            out.append(f'<rect x="1096" y="{y-14}" width="124" height="26" rx="13" fill="{LINE}"/>' + t(1158, y + 4, f"{kind} · open", 14, INK, 400, "middle"))
        y += 41
    return "\n".join(out)

def public():
    rnd = random.Random(8)
    out = [chrome("github.io/gridbot-stats")]
    out.append(t(190, 106, "Grid bot results", 30, INK, 650))
    out.append(t(190, 134, "Automated grid trading on a perpetual future. Statistics only.", 16, MUTE))
    out.append(f'<rect x="190" y="152" width="900" height="50" rx="10" fill="{CARD}" stroke="{LINE}"/><rect x="190" y="152" width="4" height="50" fill="{WARN}"/>')
    out.append(t(212, 183, "Delayed statistics of my own automated trading: percent and counts only.", 15, MUTE))
    def grid_card(y, label, status, scol, pct, cycles, days, pos, seed, end):
        r = random.Random(seed); n = 15; v = 0.0; vals = []
        for i in range(n):
            v += (r.random() - 0.35) * 0.55; vals.append(v)
        k = end / vals[-1] if vals[-1] else 1; vals = [x * k for x in vals]
        o = [card(190, y, 900, 262)]
        o.append(t(214, y + 36, label, 20, INK, 650))
        o.append(f'<rect x="{1090-24-110}" y="{y+16}" width="110" height="28" rx="14" fill="none" stroke="{scol}"/>' + t(1090 - 24 - 55, y + 36, status, 14, scol, 400, "middle"))
        for i, (l, val, c) in enumerate((("Realised result, % of margin", pct, scol if status == "running" else WARN), ("Completed cycles", cycles, INK), ("Days running", days, INK), ("Open position then", pos, INK))):
            o.append(metric(214 + i * 215, y + 76, l, val, c))
        x0, x1, top, bot = 214, 1066, y + 150, y + 240
        lo, hi = min(0, min(vals)), max(0, max(vals)); span = (hi - lo) or 1
        yy = lambda a: bot - (a - lo) / span * (bot - top)
        o.append(f'<line x1="{x0}" x2="{x1}" y1="{yy(0):.1f}" y2="{yy(0):.1f}" stroke="{LINE}"/>')
        pts = " ".join(f"{x0 + (x1-x0)*i/(n-1):.1f},{yy(a):.1f}" for i, a in enumerate(vals))
        o.append(f'<polyline points="{pts}" fill="none" stroke="{ACCENT}" stroke-width="3" stroke-linejoin="round"/>')
        return "\n".join(o)
    out.append(grid_card(222, "Grid 1 · long", "running", OK, "+3.84%", "41", "12.0", "yes", 3, 3.84))
    out.append(grid_card(500, "Grid 2 · short", "paused", WARN, "+0.92%", "9", "3.5", "no", 5, 0.92))
    out.append(t(640, 786, "Data as of 2026-12-01 08:00 UTC (shown 24 hours late).", 14, MUTE, 400, "middle"))
    return "\n".join(out)

for name, body in (("dashboard-live-v1", live()), ("dashboard-public-v1", public())):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{body}</svg>'
    OUT.mkdir(parents=True, exist_ok=True)
    s = OUT / (name + ".svg"); s.write_text(svg, encoding="utf-8")
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), str(s), "-o", str(OUT / (name + ".png"))], check=True)
    s.unlink(); print("wrote", OUT / (name + ".png"))
