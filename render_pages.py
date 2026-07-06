import fitz
import os

def render_pages_as_images(pdf_path, output_dir, prefix):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    doc = fitz.open(pdf_path)
    for page_index in range(len(doc)):
        page = doc[page_index]
        pix = page.get_pixmap(dpi=150)
        
        image_filename = f"{prefix}_{page_index + 1}.png"
        image_filepath = os.path.join(output_dir, image_filename)
        
        pix.save(image_filepath)
        print(f"Rendered {image_filepath}")

try:
    render_pages_as_images(
        r"E:\development\PWO\Banks Logo.pdf",
        r"E:\development\PWO\src\assets\images\banks_pages",
        "bank_logo"
    )
except Exception as e:
    print(f"Error rendering banks: {e}")
