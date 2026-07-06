import fitz
import os

pdf_path = r'E:\development\PWO\Banks Logo.pdf'
out_dir = r'E:\development\PWO\src\assets\images\banks_high_res'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

doc = fitz.open(pdf_path)
page = doc[0]

# Render page at 600 DPI (which is a zoom of 600/72 = 8.33x)
zoom = 600 / 72.0
mat = fitz.Matrix(zoom, zoom)
pix = page.get_pixmap(matrix=mat)

# Save the full page for reference
page_img_path = os.path.join(out_dir, "full_page.png")
pix.save(page_img_path)

# Extract images by cropping the high-res pixmap based on their bboxes
# get_image_info returns [{'xref': int, 'smask': int, 'width': int, 'height': int, 'xres': int, 'yres': int, 'colorspace': int, 'bpc': int, 'bbox': (x0, y0, x1, y1)}, ...]
img_info_list = page.get_image_info()

for idx, img_info in enumerate(img_info_list, start=1):
    bbox = img_info['bbox']
    # Scale bbox to 600 DPI
    r = fitz.Rect(bbox) * mat
    
    crop_rect = r.intersect(pix.irect)
    crop_irect = fitz.IRect(crop_rect)
    
    if crop_irect.is_empty:
        continue
        
    # Extract sub-pixmap
    crop_pix = fitz.Pixmap(pix, crop_irect)
    
    crop_path = os.path.join(out_dir, f"logo_crop_{idx}.png")
    crop_pix.save(crop_path)
    print(f"Saved {crop_path} with size {crop_pix.width}x{crop_pix.height}")

print("Done")
