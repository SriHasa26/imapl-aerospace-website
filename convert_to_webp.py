import os
from PIL import Image


def convert_to_webp(src_dir):
    for root, dirs, files in os.walk(src_dir):
        for f in files:
            if f.lower().endswith(('.png', '.jpg', '.jpeg')):
                filepath = os.path.join(root, f)
                try:
                    img = Image.open(filepath)
                    base, ext = os.path.splitext(f)
                    webp_name = base + '.webp'
                    webp_path = os.path.join(root, webp_name)

                    save_kwargs = {'quality': 85}

                    img.save(webp_path, 'WEBP', **save_kwargs)
                    print(f'Converted: {f} -> {webp_name}')
                    img.close()
                except Exception as e:
                    print(f'Error converting {f}: {e}')


if __name__ == '__main__':
    convert_to_webp('public')
    print('\nDone converting images to WebP!')