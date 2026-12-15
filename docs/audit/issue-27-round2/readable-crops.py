from pathlib import Path
import json
from PIL import Image, ImageDraw

root = Path('docs/audit/issue-27-round2')
viewports = ['1920x1080', '1440x900', '1366x768', '768x1024', '390x844', '375x812']
regions = ['top', 'introduction', 'guide', 'objectives', 'mechanism', 'takeaway', 'figure', 'caption', 'handout', 'code', 'review', 'toc', 'toc-hover']
with (root / 'metrics-before.json').open() as file:
    before_data = json.load(file)
with (root / 'metrics-after.json').open() as file:
    after_data = json.load(file)

for viewport in viewports:
    for region in regions:
        shot_key = 'tocHover' if region == 'toc-hover' else region
        layers = []
        for label, kind, data, prefix in [
            ('preview P0', 'preview', before_data, 'preview'),
            ('before', 'before', before_data, 'before'),
            ('after', 'after', after_data, 'after-after'),
        ]:
            record = data['viewports'][viewport][kind]
            shot = record['screenshots'][shot_key]
            image = Image.open(root / f'{prefix}-{viewport}-{region}.png').convert('RGB')
            reading = record['styles']['reading']['rect']
            toc = record['styles']['toc']['rect']
            left = max(0, int(min(reading['x'], toc['x']) - 8))
            right = min(image.width, int(max(reading['x'] + reading['width'], toc['x'] + toc['width']) + 9))
            if right - left > 1000:
                left = max(0, int(reading['x'] - 8))
                right = min(image.width, int(reading['x'] + reading['width'] + 9))
            target_top = shot.get('targetTop') or 0
            top = max(0, int(target_top - 24)) if region != 'top' else 0
            crop = image.crop((left, top, right, image.height))
            layers.append((label, crop))
        width = max(image.width for _, image in layers)
        height = sum(image.height + 28 for _, image in layers)
        canvas = Image.new('RGB', (width, height), 'white')
        draw = ImageDraw.Draw(canvas)
        y = 0
        for label, image in layers:
            draw.text((4, y + 6), label, fill='black')
            canvas.paste(image, (0, y + 28))
            y += image.height + 28
        canvas.save(root / f'readable-{viewport}-{region}.png')
print('Created 78 natural-width preview/before/after review crops.')
