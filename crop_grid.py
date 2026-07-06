from PIL import Image
import os

img_path = r'E:\development\PWO\src\assets\images\banks_high_res\full_page.png'
out_dir = r'E:\development\PWO\src\assets\images\banks_final'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

img = Image.open(img_path)

cell_w = 2400
cell_h = 3300

# Top row (5 logos)
# 1. Bank Al Habib
# 2. Askari
# 3. Faysal
# 4. PayFast
# 5. Easypaisa

# Bottom row (4 logos)
# 6. UBL
# 7. Meezan
# 8. BML
# 9. Allied

logos = [
    (0, 0, "al_habib.png"),
    (1, 0, "askari.png"),
    (2, 0, "faysal.png"),
    (3, 0, "payfast.png"),
    (4, 0, "easypaisa.png"),
    (0, 1, "ubl.png"),
    (1, 1, "meezan.png"),
    (2, 1, "makramah.png"),
    (3, 1, "allied.png")
]

for col, row, name in logos:
    left = col * cell_w
    top = row * cell_h
    right = left + cell_w
    bottom = top + cell_h
    crop_img = img.crop((left, top, right, bottom))
    crop_img.save(os.path.join(out_dir, name))
    print(f"Saved {name}")
