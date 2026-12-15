from pathlib import Path
from PIL import Image, ImageDraw

root = Path('docs/audit/issue-27-round2')
viewports = ['1920x1080', '1440x900', '1366x768', '768x1024', '390x844', '375x812']
regions = ['top', 'introduction', 'guide', 'objectives', 'mechanism', 'takeaway', 'figure', 'caption', 'handout', 'code', 'review', 'toc', 'toc-hover']
for vp in viewports:
    for region in regions:
        paths = [root / f'{kind}-{vp}-{region}.png' for kind in ('preview', 'before', 'after-after')]
        images = [Image.open(path).convert('RGB') for path in paths]
        assert len({image.size for image in images}) == 1
        w, h = images[0].size
        scale = min(1, 640 / w)
        w, h = round(w * scale), round(h * scale)
        canvas = Image.new('RGB', (w * 3, h + 26), 'white')
        draw = ImageDraw.Draw(canvas)
        for i, image in enumerate(images):
            draw.text((i * w + 4, 5), ('preview P0', 'before', 'after')[i], fill='black')
            canvas.paste(image.resize((w, h), Image.Resampling.LANCZOS), (i * w, 26))
        canvas.save(root / f'after-contact-{vp}-{region}.jpg', quality=90)
