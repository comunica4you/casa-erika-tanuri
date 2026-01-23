from PIL import Image, ImageDraw

def create_circle_card(filename):
    img = Image.new('RGB', (1000, 1000), 'white')
    draw = ImageDraw.Draw(img)
    # Draw large black circle in center
    draw.ellipse((200, 200, 800, 800), fill='black')
    img.save(filename)

def create_stripes_card(filename):
    img = Image.new('RGB', (1000, 1000), 'white')
    draw = ImageDraw.Draw(img)
    # Draw vertical stripes
    for i in range(0, 1000, 200):
        draw.rectangle((i, 0, i + 100, 1000), fill='black')
    img.save(filename)

def create_checkerboard_card(filename):
    img = Image.new('RGB', (1000, 1000), 'white')
    draw = ImageDraw.Draw(img)
    square_size = 250
    for x in range(0, 1000, square_size):
        for y in range(0, 1000, square_size):
            if (x // square_size + y // square_size) % 2 == 0:
                draw.rectangle((x, y, x + square_size, y + square_size), fill='black')
    img.save(filename)

def create_face_card(filename):
    img = Image.new('RGB', (1000, 1000), 'white')
    draw = ImageDraw.Draw(img)
    # Face outline
    draw.ellipse((100, 100, 900, 900), outline='black', width=20)
    # Eyes
    draw.ellipse((300, 350, 400, 450), fill='black')
    draw.ellipse((600, 350, 700, 450), fill='black')
    # Smile
    draw.arc((300, 500, 700, 750), start=0, end=180, fill='black', width=20)
    img.save(filename)

# Create directory if not exists
import os
os.makedirs('/home/ubuntu/casa-erika-tanuri/ebook_assets', exist_ok=True)

create_circle_card('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_circle.png')
create_stripes_card('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_stripes.png')
create_checkerboard_card('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_checker.png')
create_face_card('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_face.png')

print("High contrast cards generated successfully.")
