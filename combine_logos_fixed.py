from PIL import Image
import os

src_dir = r'E:\development\PWO\src\assets\images\banks_high_res'
out_dir = r'E:\development\PWO\src\assets\images\banks_combined'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

def combine_vertical(img_top_name, img_bottom_name, out_name):
    try:
        top = Image.open(os.path.join(src_dir, img_top_name))
        bottom = Image.open(os.path.join(src_dir, img_bottom_name))
        
        # Calculate new width and height
        new_w = max(top.width, bottom.width)
        new_h = top.height + bottom.height + 20 # 20px padding
        
        new_img = Image.new('RGBA', (new_w, new_h), (255, 255, 255, 0))
        
        # Paste top centered
        new_img.paste(top, ((new_w - top.width) // 2, 0))
        # Paste bottom centered
        new_img.paste(bottom, ((new_w - bottom.width) // 2, top.height + 20))
        
        new_img.save(os.path.join(out_dir, out_name))
        print(f"Combined {out_name}")
    except Exception as e:
        print(f"Error combining {out_name}: {e}")

def combine_horizontal(img_left_name, img_right_name, out_name):
    try:
        left = Image.open(os.path.join(src_dir, img_left_name))
        right = Image.open(os.path.join(src_dir, img_right_name))
        
        # Calculate new width and height
        new_w = left.width + right.width + 20
        new_h = max(left.height, right.height)
        
        new_img = Image.new('RGBA', (new_w, new_h), (255, 255, 255, 0))
        
        # Paste left vertically centered
        new_img.paste(left, (0, (new_h - left.height) // 2))
        # Paste right vertically centered
        new_img.paste(right, (left.width + 20, (new_h - right.height) // 2))
        
        new_img.save(os.path.join(out_dir, out_name))
        print(f"Combined {out_name}")
    except Exception as e:
        print(f"Error combining {out_name}: {e}")

def copy_file(src_name, out_name):
    try:
        img = Image.open(os.path.join(src_dir, src_name))
        img.save(os.path.join(out_dir, out_name))
        print(f"Copied {out_name}")
    except Exception as e:
        print(f"Error copying {out_name}: {e}")

# 1. Bank Al Habib
combine_vertical('logo_crop_2.png', 'logo_crop_10.png', 'al_habib.png')
# 2. Faysal Bank (Only have wordmark)
copy_file('logo_crop_3.png', 'faysal.png')
# 3. Easypaisa
copy_file('logo_crop_7.png', 'easypaisa.png')
# 4. Bank Makramah
combine_vertical('logo_crop_11.png', 'logo_crop_6.png', 'makramah.png')
# 5. Askari Bank (Emblem left, wordmark right)
combine_horizontal('logo_crop_4.png', 'logo_crop_1.png', 'askari.png')
# 6. UBL (Icon top, wordmark bottom or side by side?) UBL is usually icon left, wordmark right. Let's do horizontal.
combine_horizontal('logo_crop_8.png', 'logo_crop_12.png', 'ubl.png')
# 7. Meezan Bank
copy_file('logo_crop_9.png', 'meezan.png')
# 8. Allied Bank
copy_file('logo_crop_13.png', 'allied.png')
