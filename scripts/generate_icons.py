import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path(__file__).resolve().parents[1]
ICONS_DIR = BASE_DIR / "public" / "icons"
ICONS_DIR.mkdir(parents=True, exist_ok=True)

FONT_PATH = Path("C:/Windows/Fonts/arial.ttf")


def generate(size: int) -> None:
  canvas = Image.new("RGBA", (size, size), "#0C0C0C")
  draw = ImageDraw.Draw(canvas)

  padding = size * 0.08
  inner = (padding, padding, size - padding, size - padding)
  draw.rounded_rectangle(inner, radius=size * 0.18, fill="#121212")

  glow = (padding * 1.2, padding * 1.2, size - padding * 1.2, size - padding * 1.2)
  draw.rounded_rectangle(glow, radius=size * 0.16, outline="#00C853", width=int(size * 0.02))

  letters = "FA"
  font_size = int(size * 0.38)
  try:
    font = ImageFont.truetype(str(FONT_PATH), font_size)
  except Exception:
    font = ImageFont.load_default()

  bbox = draw.textbbox((0, 0), letters, font=font)
  width = bbox[2] - bbox[0]
  height = bbox[3] - bbox[1]
  draw.text(
    ((size - width) / 2, (size - height) / 2),
    letters,
    font=font,
    fill="#F5F5F5",
  )

  output = ICONS_DIR / f"icon-{size}x{size}.png"
  canvas.save(output)
  print("generated", output)


def generate_og() -> None:
  width, height = 1200, 630
  canvas = Image.new("RGB", (width, height), "#0C0C0C")
  draw = ImageDraw.Draw(canvas)

  for i in range(0, width, 10):
    color = (0, 200, 83, max(0, 120 - int(i * 0.08)))
    draw.line([(i, 0), (0, i)], fill=color, width=2)

  draw.rounded_rectangle((40, 40, width - 40, height - 40), radius=40, outline="#1F1F1F", width=4)

  font_large = ImageFont.truetype(str(FONT_PATH), 80)
  font_small = ImageFont.truetype(str(FONT_PATH), 30)

  draw.text((80, 120), "FinAware", font=font_large, fill="#F5F5F5")
  draw.text((80, 220), "Educational Finance • Markets • AI", font=font_small, fill="#AFAFAF")
  draw.text((80, 320), "Weekly long-form insights for first-time investors.", font=font_small, fill="#AFAFAF")

  output = BASE_DIR / "public" / "og-card.png"
  canvas.save(output)
  print("generated", output)


if __name__ == "__main__":
  for dimension in (192, 512):
    generate(dimension)
  generate_og()

