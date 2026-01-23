import os
from weasyprint import HTML, CSS

# --- 1. DEFINE CONTENT & STRUCTURE ---
# We will construct a rich HTML string with CSS embedded.
# This allows for "magazine style" layout: columns, colored boxes, rounded corners, etc.

def generate_html_content():
    # Images paths (absolute for WeasyPrint)
    base_path = "file:///home/ubuntu/casa-erika-tanuri/client/public/images/"
    
    html = f"""
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <style>
            @page {{
                size: A4;
                margin: 0; /* Full bleed */
            }}
            @font-face {{
                font-family: 'Quicksand';
                src: local('Quicksand'), local('Arial'); /* Fallback */
            }}
            body {{
                font-family: 'Quicksand', sans-serif;
                margin: 0;
                padding: 0;
                color: #2E5C55; /* Dark Green */
                background-color: #FDFBF7; /* Cream */
            }}
            
            /* --- UTILS --- */
            .page {{
                width: 210mm;
                height: 297mm;
                position: relative;
                overflow: hidden;
                page-break-after: always;
            }}
            .bg-green {{ background-color: #2E5C55; color: #FDFBF7; }}
            .bg-pink {{ background-color: #B86B77; color: #fff; }}
            .bg-cream {{ background-color: #FDFBF7; }}
            .text-green {{ color: #2E5C55; }}
            .text-pink {{ color: #B86B77; }}
            
            /* --- COVER PAGE --- */
            .cover {{
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: linear-gradient(135deg, #FDFBF7 0%, #E8F5E9 100%);
                text-align: center;
            }}
            .cover-img {{
                width: 180mm;
                height: auto;
                border-radius: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                margin-bottom: 40px;
                border: 8px solid white;
            }}
            .cover h1 {{
                font-size: 42pt;
                line-height: 1.1;
                margin: 0 0 20px 0;
                color: #2E5C55;
            }}
            .cover h2 {{
                font-size: 18pt;
                font-weight: normal;
                color: #B86B77;
                margin: 0;
            }}
            
            /* --- CHAPTER INTRO PAGES --- */
            .chapter-intro {{
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                background-color: #2E5C55;
                color: white;
                text-align: center;
                padding: 40px;
            }}
            .chapter-intro img {{
                width: 120mm;
                margin-bottom: 40px;
                filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
            }}
            .chapter-intro h1 {{
                font-size: 36pt;
                margin-bottom: 20px;
                border-bottom: 4px solid #B86B77;
                padding-bottom: 10px;
            }}
            .chapter-intro p {{
                font-size: 16pt;
                max-width: 80%;
                line-height: 1.5;
            }}

            /* --- CONTENT PAGES (Magazine Style) --- */
            .content-page {{
                padding: 20mm;
                background-image: url('{base_path}amigurumi-hero-bg.png'); /* Texture */
                background-size: cover;
                background-opacity: 0.1;
            }}
            .header {{
                position: absolute;
                top: 0; left: 0; right: 0;
                height: 15mm;
                background-color: #B86B77;
                display: flex;
                align-items: center;
                padding: 0 20mm;
                color: white;
                font-weight: bold;
                font-size: 10pt;
            }}
            .page-number {{
                position: absolute;
                bottom: 10mm;
                right: 10mm;
                font-size: 12pt;
                font-weight: bold;
                color: #2E5C55;
            }}
            
            .two-col {{
                column-count: 2;
                column-gap: 10mm;
                text-align: justify;
            }}
            
            h2 {{
                font-size: 24pt;
                color: #B86B77;
                margin-top: 0;
                border-left: 5px solid #2E5C55;
                padding-left: 15px;
            }}
            h3 {{
                font-size: 16pt;
                color: #2E5C55;
                margin-top: 20px;
            }}
            p {{
                font-size: 11pt;
                line-height: 1.6;
                margin-bottom: 15px;
            }}
            
            .highlight-box {{
                background-color: white;
                border-radius: 15px;
                padding: 20px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                margin: 20px 0;
                border-left: 5px solid #B86B77;
                break-inside: avoid;
            }}

            /* --- ACTIVITY CARDS (Cutouts) --- */
            .cutout-page {{
                background-color: white;
                padding: 20mm;
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                align-content: flex-start;
            }}
            .cutout-card {{
                width: 45%;
                height: 45%;
                border: 2px dashed #ccc;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
            }}
            .cutout-card img {{
                max-width: 90%;
                max-height: 90%;
            }}
            .scissors-icon {{
                position: absolute;
                top: -10px;
                left: -10px;
                background: white;
                padding: 2px;
                font-size: 12px;
            }}

        </style>
    </head>
    <body>

        <!-- PAGE 1: COVER -->
        <div class="page cover">
            <img src="{base_path}ebook-cover-amigurumi.png" class="cover-img">
            <h1>Desvendando o Mundo<br>com Novos Olhos</h1>
            <h2>Manual de Orientação e Ação para Mães</h2>
            <div style="margin-top: 40px; font-weight: bold; color: #2E5C55;">
                Dra. Érika Tanuri<br>CREFITO 19-36518F
            </div>
        </div>

        <!-- PAGE 2: WELCOME (Intro) -->
        <div class="page chapter-intro">
            <img src="{base_path}amigurumi-baby.png">
            <h1>Boas-vindas</h1>
            <p>Você não está sozinha nesta jornada. Este manual foi feito com carinho para guiar seus primeiros passos na estimulação visual do seu filho.</p>
        </div>

        <!-- PAGE 3: CONTENT (Diagnósticos) -->
        <div class="page content-page">
            <div class="header">CAPÍTULO 1: ENTENDENDO O DIAGNÓSTICO</div>
            
            <h2>O que meu filho tem?</h2>
            
            <div class="two-col">
                <p>Receber um diagnóstico visual pode ser assustador, mas a informação é sua maior aliada. Vamos entender os termos mais comuns de forma simples e acolhedora.</p>
                
                <div class="highlight-box">
                    <h3>Baixa Visão</h3>
                    <p>Significa que a criança enxerga, mas com dificuldades que óculos comuns não corrigem totalmente. Ela precisa de contrastes fortes e objetos maiores.</p>
                </div>

                <div class="highlight-box">
                    <h3>Deficiência Visual Cortical (DVC)</h3>
                    <p>O problema não está nos olhos, mas no cérebro. O olho capta a imagem, mas o cérebro tem dificuldade em processá-la. A boa notícia? O cérebro é plástico e pode aprender!</p>
                </div>

                <p>Cada criança é única. O diagnóstico é apenas um ponto de partida, não um destino final. Com a estimulação certa, podemos desenvolver caminhos incríveis.</p>
            </div>
            <div class="page-number">3</div>
        </div>

        <!-- PAGE 4: CHAPTER 2 (Atividades) -->
        <div class="page chapter-intro" style="background-color: #B86B77;">
            <img src="{base_path}amigurumi-patch-doll.png">
            <h1>Rotina Guiada</h1>
            <p>10 Atividades práticas para fazer em casa, transformando brincadeira em desenvolvimento.</p>
        </div>

        <!-- PAGE 5: ACTIVITIES CONTENT -->
        <div class="page content-page">
            <div class="header" style="background-color: #2E5C55;">CAPÍTULO 2: MÃOS NA MASSA</div>
            
            <h2>Como Estimular?</h2>
            
            <div class="highlight-box" style="background-color: #E8F5E9; border-left-color: #2E5C55;">
                <h3>Regra de Ouro</h3>
                <p><b>Frequência:</b> 3 vezes ao dia<br><b>Duração:</b> 5 a 10 minutos<br><b>Ambiente:</b> Sem barulho, com luz suave e sem distrações visuais.</p>
            </div>

            <div class="two-col">
                <h3>Atividade 1: O Poder do Contraste</h3>
                <p>Use os cartões preto e branco (anexos no final). Posicione a 20-30cm do rosto do bebê. Mova lentamente para os lados. O objetivo é que ele tente seguir com o olhar.</p>
                
                <h3>Atividade 2: Luz e Sombra</h3>
                <p>Em um quarto escuro, use uma lanterna suave (pode cobrir com um pano fino). Ilumine um brinquedo favorito. A luz ajuda a focar a atenção visual.</p>
                
                <h3>Atividade 3: Texturas Táteis</h3>
                <p>A visão se integra com o tato. Deixe a criança tocar em objetos rugosos, macios e ásperos enquanto você descreve: "Olha, que macio!".</p>
            </div>
            <div class="page-number">5</div>
        </div>

        <!-- PAGE 6: CUTOUTS (Anexos) -->
        <div class="page cutout-page">
            <div style="width: 100%; text-align: center; margin-bottom: 20px;">
                <h2 style="border: none;">Anexo: Cartões de Alto Contraste</h2>
                <p>Imprima esta página, cole em papelão e recorte nas linhas pontilhadas.</p>
            </div>
            
            <div class="cutout-card">
                <span class="scissors-icon">✂️ Recortar</span>
                <!-- Using inline SVG for contrast patterns if images missing, or images -->
                <svg width="200" height="200" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="black" />
                </svg>
            </div>
            <div class="cutout-card">
                <span class="scissors-icon">✂️ Recortar</span>
                <svg width="200" height="200" viewBox="0 0 100 100">
                    <rect x="10" y="10" width="80" height="20" fill="black" />
                    <rect x="10" y="40" width="80" height="20" fill="black" />
                    <rect x="10" y="70" width="80" height="20" fill="black" />
                </svg>
            </div>
            <div class="cutout-card">
                <span class="scissors-icon">✂️ Recortar</span>
                <svg width="200" height="200" viewBox="0 0 100 100">
                    <rect x="10" y="10" width="40" height="40" fill="black" />
                    <rect x="50" y="50" width="40" height="40" fill="black" />
                </svg>
            </div>
            <div class="cutout-card">
                <span class="scissors-icon">✂️ Recortar</span>
                <svg width="200" height="200" viewBox="0 0 100 100">
                    <circle cx="35" cy="35" r="10" fill="black" />
                    <circle cx="65" cy="35" r="10" fill="black" />
                    <path d="M 30 70 Q 50 90 70 70" stroke="black" stroke-width="5" fill="none" />
                </svg>
            </div>
        </div>

    </body>
    </html>
    """
    return html

def create_pdf_v5():
    html_content = generate_html_content()
    output_path = "/home/ubuntu/casa-erika-tanuri/client/public/ebook-desvendando-o-mundo-v5.pdf"
    
    HTML(string=html_content, base_url="/home/ubuntu/casa-erika-tanuri/client/public/images/").write_pdf(output_path)
    print(f"PDF V5 Magazine Style generated at: {output_path}")

if __name__ == "__main__":
    create_pdf_v5()
