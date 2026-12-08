"""Lager en QR-kode (qr-kode.png og qr-kode.svg) som peker til nettsiden.

Bruk:
    pip install segno
    python lag-qr.py https://BRUKERNAVN.github.io/naturfag-eksamen/
"""
import sys

import segno

if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
    sys.exit("Bruk: python lag-qr.py <url-til-nettsiden>")

url = sys.argv[1]
qr = segno.make(url, error="m")
qr.save("qr-kode.png", scale=12, border=3)
qr.save("qr-kode.svg", scale=12, border=3)
print(f"Laget qr-kode.png og qr-kode.svg for {url}")
