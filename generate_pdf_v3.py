from fpdf import FPDF
import os

class PDF(FPDF):
    def header(self):
        self.set_font('DejaVu', 'I', 8)
        self.set_text_color(128)
        self.cell(0, 10, 'Casa de Desenvolver - Érika Tanuri', 0, 0, 'R')
        self.ln(20)

    def footer(self):
        self.set_y(-15)
        self.set_font('DejaVu', 'I', 8)
        self.set_text_color(128)
        self.cell(0, 10, f'Página {self.page_no()}', 0, 0, 'C')

    def chapter_title(self, title):
        self.set_font('DejaVu', 'B', 16)
        self.set_text_color(88, 110, 92) # Dark Green #586e5c
        self.cell(0, 10, title, 0, 1, 'L')
        self.ln(5)

    def chapter_body(self, body):
        self.set_font('DejaVu', '', 12)
        self.set_text_color(50)
        self.multi_cell(0, 8, body)
        self.ln()

    def add_card_image(self, image_path, title):
        self.add_page()
        self.chapter_title(title)
        self.ln(10)
        self.image(image_path, x=35, w=140)
        self.ln(10)
        self.set_font('DejaVu', 'I', 10)
        self.cell(0, 10, 'Recorte este cartão e cole em papelão rígido.', 0, 1, 'C')

pdf = PDF()

# Add a Unicode font (DejaVuSans)
pdf.add_font('DejaVu', '', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', uni=True)
pdf.add_font('DejaVu', 'B', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', uni=True)
pdf.add_font('DejaVu', 'I', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', uni=True)

pdf.set_auto_page_break(auto=True, margin=15)
pdf.add_page()

# --- COVER PAGE ---
pdf.set_fill_color(244, 238, 216) # Cream #f4eed8
pdf.rect(0, 0, 210, 297, 'F')
pdf.set_y(60)
pdf.set_font('DejaVu', 'B', 36)
pdf.set_text_color(88, 110, 92) # Dark Green
pdf.multi_cell(0, 15, 'Desvendando o Mundo\ncom Novos Olhos', 0, 'C')
pdf.ln(20)
pdf.set_font('DejaVu', '', 18)
pdf.set_text_color(100)
pdf.multi_cell(0, 10, 'Manual de Orientação, Acolhimento e Ação\npara Mães de Crianças com Baixa Visão', 0, 'C')
pdf.ln(40)
pdf.set_font('DejaVu', 'B', 14)
pdf.cell(0, 10, 'Dra. Érika Tanuri', 0, 1, 'C')
pdf.set_font('DejaVu', '', 12)
pdf.cell(0, 10, 'CREFITO 19-36518F', 0, 1, 'C')
pdf.add_page()

# --- CONTENT ---
# Read content from the markdown file
with open('/home/ubuntu/casa-erika-tanuri/ebook_content_v3.md', 'r') as f:
    content = f.read()

# Split content by sections (---)
sections = content.split('---')

for section in sections:
    lines = section.strip().split('\n')
    if not lines: continue
    
    # Simple markdown parsing
    title = ""
    body = ""
    
    for line in lines:
        if line.startswith('# '):
            continue # Skip main title as it's on cover
        elif line.startswith('## '):
            continue # Skip subtitle
        elif line.startswith('### '):
            if title: # If there was a previous section, write it
                pdf.chapter_title(title)
                pdf.chapter_body(body)
                body = ""
            title = line.replace('### ', '')
        elif line.startswith('#### '):
             body += '\n\n' + line.replace('#### ', '').upper() + '\n'
        elif line.startswith('**Autora'):
             continue
        elif line.startswith('**Especialista'):
             continue
        else:
            body += line + '\n'
            
    if title:
        pdf.chapter_title(title)
        pdf.chapter_body(body)

# --- ADD CARDS ---
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_circle.png', 'Cartão 1: Círculo (Foco)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_stripes.png', 'Cartão 2: Listras (Rastreamento)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_checker.png', 'Cartão 3: Xadrez (Contraste)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_face.png', 'Cartão 4: Rosto (Social)')

pdf.output('/home/ubuntu/casa-erika-tanuri/client/public/ebook-desvendando-o-mundo-v3.pdf')
print("PDF v3 generated successfully.")
