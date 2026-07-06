from PIL import Image
import os

src_dir = r'E:\development\PWO\src\assets\images\banks_final'
out_dir = r'E:\development\PWO\src\assets\images\banks_tight'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

files = ['al_habib.png', 'askari.png', 'faysal.png', 'easypaisa.png', 'ubl.png', 'meezan.png', 'makramah.png', 'allied.png']

crop_margin = 150 # Crop 150 pixels from all sides to remove the green brackets

for f in files:
    try:
        img = Image.open(os.path.join(src_dir, f))
        left = crop_margin
        top = crop_margin
        right = img.width - crop_margin
        bottom = img.height - crop_margin
        
        # We can also find the non-white bounding box inside the cropped area
        # to ensure it's tightly cropped around the logo
        crop_img = img.crop((left, top, right, bottom))
        
        # Convert to RGB to find bounding box of non-white pixels
        bg = Image.new("RGB", crop_img.size, (255, 255, 255))
        bg.paste(crop_img, mask=crop_img.split()[3] if crop_img.mode == 'RGBA' else None)
        diff = Image.eval(bg, lambda x: 255 - x)
        bbox = diff.getbbox()
        
        if bbox:
            crop_img = crop_img.crop(bbox)
        
        crop_img.save(os.path.join(out_dir, f))
        print(f"Processed {f}")
    except Exception as e:
        print(f"Error on {f}: {e}")
