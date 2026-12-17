"""Salin hasil render app.js (versi Indonesia) ke index.html, supaya mesin pencari
langsung membaca teksnya tanpa menjalankan JavaScript. app.js tetap me-render ulang
saat halaman dibuka.

Jalankan setelah mengubah teks di app.js, dengan situs tersaji di localhost:
    python tools/prerender.py http://localhost:8125/
"""
import pathlib, re, subprocess, sys

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ROOT = pathlib.Path(__file__).resolve().parent.parent
url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8125/"

dom = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=6000",
                      "--dump-dom", url], capture_output=True, text=True, encoding="utf8", check=True).stdout

page = (ROOT / "index.html").read_text(encoding="utf8")
for pat in (r'(<nav id="nav">)(.*?)(</nav>)', r'(<main id="home">)(.*?)(</main>)', r'(<footer>)(.*?)(</footer>)'):
    got = re.search(pat, dom, re.S)
    assert got and len(got.group(2)) > 20, f"tidak ketemu: {pat}"
    page = re.sub(pat, lambda m: m.group(1) + got.group(2).strip() + m.group(3), page, count=1, flags=re.S)

(ROOT / "index.html").write_text(page, encoding="utf8")
print("ok", len(page), "bytes")
