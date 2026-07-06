from PIL import Image
import fitz
import os

pdf_path = r'E:\development\PWO\Banks Logo.pdf'
out_dir = r'E:\development\PWO\src\assets\images\banks_high_res'
page_img_path = os.path.join(out_dir, "full_page.png")

img = Image.open(page_img_path)

doc = fitz.open(pdf_path)
page = doc[0]

img_info_list = page.get_image_info()
zoom = 600 / 72.0

for idx, img_info in enumerate(img_info_list, start=1):
    bbox = img_info['bbox']
    # Scale bbox to 600 DPI
    x0 = int(bbox[0] * zoom)
    y0 = int(bbox[1] * zoom)
    x1 = int(bbox[2] * zoom)
    y1 = int(bbox[3] * zoom)
    
    crop_img = img.crop((x0, y0, x1, y1))
    crop_path = os.path.join(out_dir, f"logo_crop_{idx}.png")
    crop_img.save(crop_path)
    print(f"Saved {crop_path}")

print("Done")
