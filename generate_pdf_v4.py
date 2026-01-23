from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

# Register Unicode font
try:
    # Try to find DejaVuSans
    font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    if not os.path.exists(font_path):
        # Fallback to standard fonts if custom not found (though we installed it)
        font_name = "Helvetica"
    else:
        pdfmetrics.registerFont(TTFont('DejaVuSans', font_path))
        font_name = "DejaVuSans"
except:
    font_name = "Helvetica"

def create_pdf():
    doc = SimpleDocTemplate(
        "/home/ubuntu/casa-erika-tanuri/client/public/ebook-desvendando-o-mundo-v4.pdf",
        pagesize=A4,
        rightMargin=50, leftMargin=50,
        topMargin=50, bottomMargin=50
    )

    styles = getSampleStyleSheet()
    
    # Custom Styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontName=font_name,
        fontSize=24,
        spaceAfter=30,
        textColor=colors.HexColor('#2E5C55'), # Sage Green Dark
        alignment=1 # Center
    )
    
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Heading2'],
        fontName=font_name,
        fontSize=16,
        spaceAfter=20,
        textColor=colors.HexColor('#B86B77'), # Antique Pink
        alignment=1 # Center
    )
    
    h2_style = ParagraphStyle(
        'CustomH2',
        parent=styles['Heading2'],
        fontName=font_name,
        fontSize=16,
        spaceBefore=20,
        spaceAfter=10,
        textColor=colors.HexColor('#2E5C55')
    )
    
    h3_style = ParagraphStyle(
        'CustomH3',
        parent=styles['Heading3'],
        fontName=font_name,
        fontSize=14,
        spaceBefore=15,
        spaceAfter=10,
        textColor=colors.HexColor('#B86B77')
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['Normal'],
        fontName=font_name,
        fontSize=12,
        leading=16,
        spaceAfter=10,
        alignment=4 # Justify
    )

    highlight_style = ParagraphStyle(
        'Highlight',
        parent=body_style,
        backColor=colors.HexColor('#F5F5DC'), # Cream
        borderColor=colors.HexColor('#2E5C55'),
        borderWidth=1,
        borderPadding=10,
        borderRadius=5
    )

    story = []

    # --- COVER PAGE ---
    # Cover Image
    cover_img_path = "/home/ubuntu/casa-erika-tanuri/client/public/images/ebook-cover-amigurumi.png"
    if os.path.exists(cover_img_path):
        im = Image(cover_img_path, width=6*inch, height=8*inch) # Adjusted for cover
        story.append(im)
    
    story.append(Spacer(1, 20))
    story.append(Paragraph("Desvendando o Mundo com Novos Olhos", title_style))
    story.append(Paragraph("Manual de Orientação, Acolhimento e Ação para Mães", subtitle_style))
    story.append(Spacer(1, 40))
    story.append(Paragraph("Dra. Érika Tanuri (CREFITO 19-36518F)", ParagraphStyle('Author', parent=body_style, alignment=1)))
    story.append(PageBreak())

    # --- CONTENT FROM MARKDOWN ---
    # Read the markdown content
    with open('/home/ubuntu/casa-erika-tanuri/ebook_content_v4.md', 'r') as f:
        content = f.read()

    # Simple Markdown Parser
    lines = content.split('\n')
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        if line.startswith('# '):
            # Skip title as we did a custom cover
            continue
        elif line.startswith('## '):
             # Skip subtitle as we did a custom cover
            continue
        elif line.startswith('### '):
            story.append(Paragraph(line[4:], h2_style))
        elif line.startswith('#### '):
            story.append(Paragraph(line[5:], h3_style))
        elif line.startswith('---'):
            story.append(Spacer(1, 10))
            story.append(Paragraph("_" * 50, body_style))
            story.append(Spacer(1, 10))
        elif line.startswith('* '):
            story.append(Paragraph(f"• {line[2:]}", body_style))
        elif line.startswith('|'):
             # Very basic table handling - skip for now or treat as text if complex
             pass 
        else:
            # Check for bold syntax **text**
            formatted_line = line.replace('**', '<b>', 1).replace('**', '</b>', 1)
            story.append(Paragraph(formatted_line, body_style))

    # --- EVOLUTION DIARY TABLE (Manual Recreation) ---
    story.append(PageBreak())
    story.append(Paragraph("Diário de Evolução", h2_style))
    story.append(Paragraph("Marque toda sexta-feira para acompanhar o progresso:", body_style))
    story.append(Spacer(1, 10))

    data = [
        ['Sinais de Progresso', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
        ['Fixou o olhar por 3s?', ' ', ' ', ' ', ' '],
        ['Seguiu o objeto?', ' ', ' ', ' ', ' '],
        ['Sorriu ao ver rosto?', ' ', ' ', ' ', ' '],
        ['Tentou pegar objeto?', ' ', ' ', ' ', ' '],
        ['Ficou mais calmo?', ' ', ' ', ' ', ' ']
    ]
    
    t = Table(data, colWidths=[200, 50, 50, 50, 50])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2E5C55')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), font_name), # Bold if available
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#F5F5DC')),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(t)
    
    # --- CONTRAST CARDS SECTION ---
    story.append(PageBreak())
    story.append(Paragraph("Anexo: Cartões de Alto Contraste", title_style))
    story.append(Paragraph("Recorte e cole em papelão rígido para usar nos exercícios.", body_style))
    story.append(Spacer(1, 20))
    
    # Add generated contrast images
    cards = [
        "/home/ubuntu/casa-erika-tanuri/card_circle.png",
        "/home/ubuntu/casa-erika-tanuri/card_stripes.png",
        "/home/ubuntu/casa-erika-tanuri/card_checker.png",
        "/home/ubuntu/casa-erika-tanuri/card_face.png"
    ]
    
    # Create a 2x2 grid for cards
    card_images = []
    for card_path in cards:
        if os.path.exists(card_path):
            card_images.append(Image(card_path, width=3*inch, height=3*inch))
    
    if len(card_images) >= 4:
        data_cards = [
            [card_images[0], card_images[1]],
            [card_images[2], card_images[3]]
        ]
        t_cards = Table(data_cards, colWidths=[3.5*inch, 3.5*inch], rowHeights=[3.5*inch, 3.5*inch])
        t_cards.setStyle(TableStyle([
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ]))
        story.append(t_cards)

    doc.build(story)
    print("PDF v4 generated successfully!")

if __name__ == "__main__":
    create_pdf()
