from fpdf import FPDF
import os

class PDF(FPDF):
    def header(self):
        # Logo placeholder or header text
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
        # Center image
        self.image(image_path, x=35, w=140)
        self.ln(10)
        self.set_font('DejaVu', 'I', 10)
        self.cell(0, 10, 'Recorte este cartão e cole em papelão rígido.', 0, 1, 'C')

pdf = PDF()

# Add a Unicode font (DejaVuSans)
pdf.add_font('DejaVu', '', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', uni=True)
# Fallback to regular font for Bold and Italic to avoid file not found errors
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
pdf.multi_cell(0, 10, 'Guia Prático de Estimulação Visual\npara Pais e Cuidadores', 0, 'C')
pdf.ln(40)
pdf.set_font('DejaVu', 'B', 14)
pdf.cell(0, 10, 'Dra. Érika Tanuri', 0, 1, 'C')
pdf.set_font('DejaVu', '', 12)
pdf.cell(0, 10, 'CREFITO 19-36518F', 0, 1, 'C')
pdf.add_page()

# --- CONTENT ---
content = """
Introdução: Um Convite à Esperança

Querida mãe, querido pai,

Se você está lendo este guia, provavelmente seu coração está cheio de dúvidas e, talvez, de angústia. Receber um diagnóstico visual de um filho é um momento que muda tudo. O chão parece sumir, e o futuro, que antes parecia tão claro, de repente se torna incerto.

Eu escrevi este material pensando em você. Em você que mora longe dos grandes centros, que não tem um especialista em reabilitação visual na sua cidade, mas que tem o desejo ardente de fazer o melhor pelo seu filho.

A visão não acontece apenas nos olhos; ela acontece no cérebro. E a boa notícia é que o cérebro da criança é incrivelmente plástico — ele pode aprender, adaptar-se e criar novos caminhos. Isso significa que há muito o que podemos fazer.

Este e-book não substitui o acompanhamento profissional, mas é uma ponte. Uma ponte de esperança e ação para você começar a estimular seu filho hoje mesmo, aí na sua sala, com amor e brincadeira.

Vamos juntos desvendar esse novo mundo?

Com carinho,
Érika Tanuri

---

Capítulo 1: Entendendo o Diagnóstico
O que o laudo não te conta

Antes de começarmos as atividades, é fundamental entendermos o que está acontecendo. O diagnóstico oftalmológico (como catarata congênita, glaucoma, retinopatia da prematuridade ou cegueira cortical) nos diz a causa clínica. Mas ele não nos diz como seu filho enxerga.

Para ajudar seu filho, precisamos nos tornar detetives da visão funcional dele. Observe:

1. Reação à Luz: Ele se incomoda com o sol? Ou ele busca a luz, olhando fixamente para lâmpadas?
2. Fixação: Ele consegue olhar para o seu rosto quando você fala com ele?
3. Seguimento: Se você mover um brinquedo colorido na frente dele, os olhos acompanham?
4. Alcance: Ele tenta pegar objetos que vê?

Dica de Ouro: Anote essas observações em um caderno. Elas serão valiosas para qualquer profissional que for avaliar seu filho no futuro.

---

Capítulo 2: Preparando o Ambiente
Sua casa, o melhor lugar de estimulação

Você não precisa de uma clínica equipada para começar. Sua casa é o ambiente mais rico para o desenvolvimento, desde que façamos pequenas adaptações.

1. Contraste é Rei:
Para crianças com baixa visão, o mundo pode parecer "lavado" ou embaçado. O contraste ajuda o cérebro a identificar onde termina um objeto e começa outro.
* Use toalhas escuras na mesa se o prato for branco.
* Coloque brinquedos coloridos sobre um tapete liso e escuro (evite tapetes estampados que confundem a visão).

2. Iluminação Estratégica:
A luz deve iluminar o objeto, não os olhos da criança.
* Posicione a luz vindo de trás ou de lado da criança, focando no brinquedo ou atividade.
* Evite que a criança fique de frente para janelas muito claras que causem ofuscamento.

3. Menos é Mais:
Um ambiente cheio de brinquedos espalhados pode ser visualmente caótico.
* Apresente um ou dois objetos por vez.
* Dê tempo para a criança processar o que está vendo. O "tempo de resposta" dela pode ser maior que o seu. Espere.

---

Capítulo 3: 10 Atividades Práticas de Estimulação Visual

Aqui estão 10 atividades sequenciais, organizadas da mais simples para a mais complexa. Faça no ritmo da criança, sempre com alegria. Se ela cansar ou chorar, pare e tente depois. A estimulação deve ser prazerosa!

Atividade 1: A Lanterna Mágica (Foco e Fixação)
Objetivo: Ensinar a criança a fixar o olhar em um ponto de luz.
Material: Uma lanterna pequena e papel celofane colorido (vermelho ou amarelo).
Como fazer:
1. Em um quarto penumbra (meia-luz), cubra a lanterna com o celofane para a luz não ficar forte demais.
2. Acenda a lanterna a cerca de 30-40cm do rosto da criança, na linha central dos olhos.
3. Quando ela olhar, diga "Olha a luz!" com entusiasmo.
4. Desligue e veja se ela procura. Repita.

Atividade 2: O Seguidor de Luz (Seguimento Visual)
Objetivo: Estimular o movimento dos olhos acompanhando um objeto.
Material: A mesma lanterna da atividade anterior.
Como fazer:
1. Com a criança focada na luz, mova a lanterna lentamente para a direita.
2. Observe se os olhos (ou a cabeça) acompanham.
3. Volte ao centro e mova para a esquerda.
4. Faça movimentos horizontais suaves. Depois, tente verticais (para cima e para baixo).

Atividade 3: Cartões de Alto Contraste (Percepção de Forma)
Objetivo: Estimular a percepção de formas simples em preto e branco.
Material: Cartões impressos (disponíveis no final deste e-book).
Como fazer:
1. Mostre o cartão com um círculo preto a 30cm do rosto da criança.
2. Mova levemente o cartão para chamar a atenção.
3. Troque para o cartão com listras ou xadrez.

Atividade 4: O Chocalho Brilhante (Integração Visão-Audição)
Objetivo: Associar o som à localização visual do objeto.
Material: Um chocalho colorido ou garrafinha com arroz e fitas brilhantes.
Como fazer:
1. Balance o chocalho no lado direito da criança (fora do campo visual central).
2. Espere ela virar os olhos ou a cabeça em direção ao som.
3. Quando ela localizar o objeto visualmente, parabenize e deixe ela tocar.

Atividade 5: A Caixa Surpresa (Coordenação Olho-Mão)
Objetivo: Estimular o alcance guiado pela visão.
Material: Uma caixa de sapato encapada com papel preto e brinquedos de cores vibrantes.
Como fazer:
1. Coloque um brinquedo de cor forte dentro da caixa preta (o fundo preto destaca a cor do brinquedo).
2. Incentive a criança a olhar e colocar a mão para pegar.

Atividade 6: O Rosto da Mamãe (Interação Social Visual)
Objetivo: Estimular o contato visual humano.
Material: Batom vermelho ou óculos divertidos.
Como fazer:
1. Pinte os lábios com uma cor forte (vermelho ou vinho) ou use óculos coloridos.
2. Aproxime seu rosto do da criança (20-30cm).
3. Converse, cante e faça expressões faciais exageradas.

Atividade 7: Pista de Corrida (Rastreamento Visual Amplo)
Objetivo: Acompanhar movimento em distâncias maiores.
Material: Carrinho ou bola colorida e fita crepe colorida no chão.
Como fazer:
1. Cole uma fita colorida no chão contrastante.
2. Role a bola ou passe o carrinho sobre a fita.
3. Peça para a criança acompanhar o movimento do "carro na estrada" apenas com os olhos.

Atividade 8: Encontre o Par (Discriminação Visual)
Objetivo: Identificar semelhanças e diferenças.
Material: 2 pares de objetos idênticos (ex: 2 bolas vermelhas, 2 blocos azuis).
Como fazer:
1. Coloque uma bola vermelha na frente da criança.
2. Mostre a outra bola vermelha e o bloco azul.
3. Pergunte: "Qual é igual a este?".

Atividade 9: O Espelho Mágico (Autoconhecimento Visual)
Objetivo: Reconhecimento de si e percepção de profundidade.
Material: Espelho inquebrável seguro para crianças.
Como fazer:
1. Coloque a criança frente ao espelho.
2. Toque na imagem dela no espelho e diga o nome dela.
3. Cole adesivos coloridos no espelho para ela tentar "pegar".

Atividade 10: Caça ao Tesouro Sensorial (Visão Funcional no Espaço)
Objetivo: Usar a visão para se deslocar e encontrar objetos.
Material: Brinquedos favoritos escondidos parcialmente.
Como fazer:
1. Em um tapete liso, esconda parte de um brinquedo favorito debaixo de um pano.
2. Incentive a criança a encontrar visualmente onde está o brinquedo e ir até ele.

---

Conclusão: Um Passo de Cada Vez

Lembre-se: o desenvolvimento não é uma corrida de velocidade, é uma maratona. Comemore cada pequeno olhar, cada fixação, cada sorriso em resposta a um estímulo.

Se você notar que seu filho tem muita dificuldade, não desista. A persistência amorosa é a chave. E quando possível, procure uma avaliação especializada.

Estou aqui torcendo por vocês.

Dra. Érika Tanuri
Casa de Desenvolver
Goiânia - GO
(62) 99988-4398
"""

# Process text content
sections = content.split('---')
for section in sections:
    lines = section.strip().split('\n')
    if not lines: continue
    
    title = lines[0]
    body = '\n'.join(lines[1:])
    
    if title.startswith('Capítulo') or title.startswith('Introdução') or title.startswith('Conclusão'):
        pdf.chapter_title(title)
        pdf.chapter_body(body)
    else:
        pdf.chapter_body(title + '\n' + body)

# --- ADD CARDS ---
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_circle.png', 'Cartão 1: Círculo (Foco)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_stripes.png', 'Cartão 2: Listras (Rastreamento)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_checker.png', 'Cartão 3: Xadrez (Contraste)')
pdf.add_card_image('/home/ubuntu/casa-erika-tanuri/ebook_assets/card_face.png', 'Cartão 4: Rosto (Social)')

pdf.output('/home/ubuntu/casa-erika-tanuri/client/public/ebook-desvendando-o-mundo.pdf')
print("PDF generated successfully.")
