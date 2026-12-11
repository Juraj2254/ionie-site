"""Builds every ionie logo file from the outlined name and the ring.

  node <brand skill>/scripts/wordmark.mjs --font fonts/geomini-800.ttf --text ionie --tracking -10 --out .work/wm-a.svg
  shape.mjs builds .work/a-ring.svg (ring, r 29, stroke 14.5, bitten by the dot), .work/a-dot.svg and .work/fav-ring.svg
  python3 build_logo.py
"""
import re, pathlib
B = pathlib.Path(__file__).parent; W = B/'.work'; L = B/'logo'; L.mkdir(exist_ok=True)
INK, ANSWER, PAPER = '#041307', '#1fd65f', '#f1f8f1'
def paths(f): return re.findall(r'<path id="([^"]+)"[^>]*? d="([^"]+)"', (W/f).read_text())
ring = paths('a-ring.svg')[0][1]; dot = paths('a-dot.svg')[0][1]; fav = paths('fav-ring.svg')[0][1]
letters = [p for i, p in paths('wm-a.svg') if i != 'l1']        # i, n, i, e. The o is drawn, not typed.
k = 62.9/29; tx = 124-31*k; ty = -58.5-33*k                       # the ring takes the o's place and its stem
def word(ink, d):
    body = ''.join(f'<path d="{p}"/>' for p in letters)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="9 -156.4 487.8 161" role="img" aria-label="ionie"><g fill="{ink}">{body}'
            f'<g transform="translate({tx:.2f} {ty:.2f}) scale({k:.4f})"><path d="{ring}"/><path fill="{d}" d="{dot}"/></g></g></svg>\n')
def sym(ink, d): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="ionie"><path fill="{ink}" d="{ring}"/><path fill="{d}" d="{dot}"/></svg>\n'
out = {
  'primary.svg': word(INK, ANSWER),
  'reversed.svg': word(PAPER, ANSWER),
  'mono.svg': word('currentColor', 'currentColor'),
  'symbol.svg': sym(INK, ANSWER),
  'symbol-reversed.svg': sym(PAPER, ANSWER),
  # the tab icon is its own drawing: a heavier ring on an Answer plate, the dot in paper
  'favicon.svg': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="{ANSWER}"/><path fill="{INK}" d="{fav}"/><circle cx="44.5" cy="19.5" r="8" fill="{PAPER}"/></svg>\n',
}
for n, s in out.items(): (L/n).write_text(s)
print('wrote', ', '.join(out))
