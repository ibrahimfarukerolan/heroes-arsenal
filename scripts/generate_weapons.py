
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import math

ROOT = Path(__file__).resolve().parent.parent

LOCAL_DIR = ROOT / "assets" / "weapons"
REMOTE_DIR = ROOT / "remote-assets"

LOCAL_DIR.mkdir(parents=True, exist_ok=True)
REMOTE_DIR.mkdir(parents=True, exist_ok=True)

SIZE = 512


def create_weapon(filename, legendary=False):
    image = Image.new(
        "RGBA",
        (SIZE, SIZE),
        (0, 0, 0, 0)
    )

    glow = Image.new(
        "RGBA",
        (SIZE, SIZE),
        (0, 0, 0, 0)
    )

    glow_draw = ImageDraw.Draw(glow)

    glow_color = (
        (255, 100, 20, 130)
        if legendary
        else (150, 175, 210, 80)
    )

    glow_draw.ellipse(
        (95, 55, 417, 457),
        fill=glow_color
    )

    glow = glow.filter(
        ImageFilter.GaussianBlur(65)
    )

    image = Image.alpha_composite(image, glow)

    sword = Image.new(
        "RGBA",
        (SIZE, SIZE),
        (0, 0, 0, 0)
    )

    draw = ImageDraw.Draw(sword)

    if legendary:
        blade = [
            (256, 25),
            (288, 80),
            (276, 110),
            (292, 145),
            (275, 180),
            (285, 210),
            (270, 320),
            (242, 320),
            (227, 210),
            (237, 180),
            (220, 145),
            (236, 110),
            (224, 80),
        ]

        draw.polygon(
            blade,
            fill="#D94A18",
            outline="#FFD16B",
            width=4
        )

        draw.polygon(
            [
                (256, 35),
                (256, 315),
                (242, 315),
                (238, 210),
                (247, 145),
            ],
            fill="#FFB347"
        )

        draw.line(
            [
                (256, 45),
                (248, 110),
                (263, 155),
                (248, 220),
                (256, 310),
            ],
            fill="#FFF1B0",
            width=6
        )

        draw.polygon(
            [
                (245, 318),
                (207, 308),
                (175, 285),
                (185, 335),
                (235, 350),
                (277, 350),
                (327, 335),
                (337, 285),
                (305, 308),
                (267, 318),
            ],
            fill="#C79235",
            outline="#FFE294",
            width=4
        )

        handle_color = "#392129"
        wrap_color = "#C79235"

    else:
        draw.polygon(
            [
                (256, 30),
                (281, 80),
                (273, 320),
                (239, 320),
                (231, 80),
            ],
            fill="#AAB8C8",
            outline="#E6EDF4",
            width=4
        )

        draw.polygon(
            [
                (256, 35),
                (256, 315),
                (241, 315),
                (234, 80),
            ],
            fill="#E6EDF4"
        )

        draw.line(
            [(256, 70), (256, 310)],
            fill="#748393",
            width=4
        )

        draw.rounded_rectangle(
            (180, 318, 332, 342),
            radius=8,
            fill="#9A8254",
            outline="#D5BA83",
            width=3
        )

        handle_color = "#76503A"
        wrap_color = "#B38C61"

    draw.rounded_rectangle(
        (243, 342, 269, 430),
        radius=6,
        fill=handle_color
    )

    for y in range(350, 425, 13):
        draw.line(
            [(244, y), (268, y + 8)],
            fill=wrap_color,
            width=6
        )

    if legendary:
        draw.polygon(
            [
                (256, 425),
                (277, 448),
                (256, 472),
                (235, 448),
            ],
            fill="#F97316",
            outline="#FFD16B",
            width=4
        )

        draw.polygon(
            [
                (256, 433),
                (265, 448),
                (256, 462),
                (247, 448),
            ],
            fill="#FFF1B0"
        )

    else:
        draw.ellipse(
            (235, 425, 277, 467),
            fill="#9A8254",
            outline="#D5BA83",
            width=4
        )

    sword = sword.rotate(
        -35,
        resample=Image.Resampling.BICUBIC,
        expand=False
    )

    image = Image.alpha_composite(image, sword)

    if legendary:
        particles = ImageDraw.Draw(image)

        for i in range(18):
            angle = i * 2.399963
            radius = 105 + (i % 5) * 20

            x = 256 + math.cos(angle) * radius
            y = 256 + math.sin(angle) * radius

            r = 2 + i % 4

            particles.ellipse(
                (x - r, y - r, x + r, y + r),
                fill=(255, 190, 75, 220)
            )

    image.save(filename)

    print(f"Created: {filename}")


create_weapon(
    LOCAL_DIR / "iron-sword.png"
)

create_weapon(
    REMOTE_DIR / "dragonfire-blade.png",
    legendary=True
)

print("All weapon images generated successfully.")
