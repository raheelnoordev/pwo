import fitz
import os

pdf_path = r'E:\development\PWO\Banks Logo.pdf'
doc = fitz.open(pdf_path)
page = doc[0]

images = page.get_image_info(xrefs=True)
print(f"Found {len(images)} images with coordinates")

images_sorted = sorted(images, key=lambda img: (img['bbox'][1], img['bbox'][0])) # sort by y, then x

for i, img in enumerate(images_sorted):
    bbox = img['bbox']
    x0, y0, x1, y1 = bbox
    print(f"Image {i+1}: xref={img['xref']}, width={img['width']}, height={img['height']}, pos=({x0:.1f}, {y0:.1f})")
    
