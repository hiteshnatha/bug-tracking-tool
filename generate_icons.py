#!/usr/bin/env python3
"""
Generate placeholder icons for the Chrome extension.
Creates simple PNG icons with a blue background and white "B" letter.
"""

import os

try:
    from PIL import Image, ImageDraw, ImageFont
    has_pil = True
except ImportError:
    has_pil = False
    print("PIL/Pillow not installed. Installing...")

if not has_pil:
    import subprocess
    subprocess.check_call(['pip', 'install', 'pillow'])
    from PIL import Image, ImageDraw, ImageFont

def create_icon(size, filename):
    """Create a simple icon with the specified size."""
    img = Image.new('RGB', (size, size), color='#0066cc')
    
    draw = ImageDraw.Draw(img)
    
    font_size = int(size * 0.6)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        try:
            font = ImageFont.truetype("arial.ttf", font_size)
        except:
            font = ImageFont.load_default()
    
    text = "B"
    
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    position = ((size - text_width) // 2, (size - text_height) // 2 - bbox[1])
    
    draw.text(position, text, fill='white', font=font)
    
    img.save(filename)
    print(f"Created {filename} ({size}x{size})")

def main():
    icons_dir = 'icons'
    
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
    
    create_icon(16, os.path.join(icons_dir, 'icon16.png'))
    create_icon(48, os.path.join(icons_dir, 'icon48.png'))
    create_icon(128, os.path.join(icons_dir, 'icon128.png'))
    
    print("\nAll icons created successfully!")
    print("You can now load the extension in Chrome.")

if __name__ == '__main__':
    main()
