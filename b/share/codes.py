"""Encode URL data offline for share.js. Requires reportlab, no network calls."""
import base64
import json
import sys
from reportlab.graphics.barcode.qrencoder import QRCode, QRErrorCorrectLevel

def encode(text):
    code = QRCode(None, QRErrorCorrectLevel.M)
    code.addData(text)
    code.make()
    size = code.getModuleCount()
    bits = bytearray((size * size + 7) // 8)
    for index in range(size * size):
        if code.isDark(*divmod(index, size)):
            bits[index // 8] |= 1 << (index % 8)
    return [size, base64.b64encode(bits).decode()]

json.dump({key: encode(value) for key, value in json.load(sys.stdin).items()}, sys.stdout)
