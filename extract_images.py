import fitz  # PyMuPDF
import os

def extract_images_from_pdf(pdf_path, output_dir, prefix):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    doc = fitz.open(pdf_path)
    count = 0
    for page_index in range(len(doc)):
        page = doc[page_index]
        image_list = page.get_images(full=True)
        
        for img_index, img in enumerate(image_list, start=1):
            xref = img[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            count += 1
            image_filename = f"{prefix}_{count}.{image_ext}"
            image_filepath = os.path.join(output_dir, image_filename)
            
            with open(image_filepath, "wb") as f:
                f.write(image_bytes)
                
            print(f"Extracted {image_filepath}")
            
    print(f"Extracted {count} images from {pdf_path}")

try:
    # Extract from 4 Images for projects.pdf
    extract_images_from_pdf(
        r"E:\development\PWO\4 Images for projects.pdf",
        r"E:\development\PWO\src\assets\images\projects",
        "project"
    )
except Exception as e:
    print(f"Error extracting projects: {e}")

try:
    # Extract from Banks Logo.pdf
    extract_images_from_pdf(
        r"E:\development\PWO\Banks Logo.pdf",
        r"E:\development\PWO\src\assets\images\banks",
        "bank"
    )
except Exception as e:
    print(f"Error extracting banks: {e}")
