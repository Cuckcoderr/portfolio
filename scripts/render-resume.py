"""Render public/resume.pdf to src/assets/resume.png (shown in the Experience section).

Usage (any Python 3 with these two packages):
    pip install pypdfium2 pillow
    python scripts/render-resume.py

Run it again whenever you replace public/resume.pdf.
"""
import pypdfium2 as pdfium

SCALE = 2.5  # 72 dpi * 2.5 = 180 dpi, sharp on retina screens

pdf = pdfium.PdfDocument("public/resume.pdf")
page = pdf[0]
image = page.render(scale=SCALE).to_pil().convert("RGB")
image.save("src/assets/resume.png", optimize=True)
print(f"Rendered page 1 of {len(pdf)} -> src/assets/resume.png ({image.width}x{image.height})")
