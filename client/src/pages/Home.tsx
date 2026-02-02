import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  CheckCircle2, 
  Heart, 
  Eye, 
  Brain, 
  Music, 
  Users, 
  Star,
  Download,
  PlayCircle,
  Glasses,
  Activity,
  MapPin
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  useEffect(() => {
    document.title = "Casa Érika Tanuri | Reabilitação Visual Infantil";
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* HERO SECTION */}
      <section id="home" className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-background to-primary/5">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-30">
          <img 
            src="/images/amigurumi-hero-bg.png" 
            alt="Fundo suave de amigurumi" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Abstract organic shapes background */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-60"></div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/40 text-secondary-foreground font-bold text-sm uppercase tracking-wider">
                <Heart className="w-4 h-4 fill-secondary-foreground" />
                <span>Confiança e Esperança</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
                Novos olhos para <br/>
                <span className="text-primary relative inline-block">
                  desvendar o mundo
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                Na Casa de Desenvolver, unimos reabilitação visual especializada e desenvolvimento infantil integrado. Levamos desenvolvimento e alívio aos pais, para que sintam confiança e esperança no futuro de seus filhos.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1 bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                    Agendar Avaliação
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <a href="#sobre">
                  <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 border-2 hover:bg-accent/50 text-foreground border-primary/20 w-full sm:w-auto">
                    <PlayCircle className="mr-2 w-5 h-5 text-primary" />
                    Conheça a Casa
                  </Button>
                </a>
              </div>
              
              <div className="pt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-bold overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i*123}`} alt="Avatar" />
                    </div>
                  ))}
                </div>
                <p>Referência em <span className="font-bold text-foreground">Baixa Visão e Autismo</span></p>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-1000 delay-200">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 group">
                <img 
                  src="/images/terapia-1.jpg" 
                  alt="Criança em terapia visual na Casa Érika Tanuri" 
                  className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-display font-bold text-xl">Desenvolvimento Global</p>
                  <p className="text-sm opacity-90 font-light">Suporte integral às necessidades da criança</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-[2rem] shadow-xl animate-bounce-slow border border-primary/10">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/20 p-2 rounded-full">
                    <Star className="w-6 h-6 text-primary fill-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Excelência</p>
                    <p className="text-xs text-muted-foreground">Clínica Especializada</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="sobre" className="py-24 bg-accent/30 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/30 rounded-full blur-2xl"></div>
              <img 
                src="/images/erika-perfil.jpg" 
                alt="Dra. Érika Tanuri" 
                className="rounded-[2rem] shadow-2xl w-full h-auto object-cover relative z-10 aspect-[3/4]"
              />
              <div className="absolute -bottom-10 -right-10 w-full h-full border-4 border-primary/20 rounded-[2rem] -z-0 transform translate-x-4 translate-y-4"></div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Nossa Especialista</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Dra. Érika Tanuri <br/>
                <span className="text-primary text-2xl font-normal">CREFITO 19-36518F</span>
              </h2>
              
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Fisioterapeuta graduada há mais de 25 anos, com vasta experiência em <strong>Ortóptica e Ciências da Visão</strong>. Dedica sua carreira a transformar a vida de crianças e adultos com baixa visão.
                </p>
                
                <div className="bg-white/50 p-6 rounded-[2rem] border border-primary/10 text-sm space-y-2">
                  <h4 className="font-bold text-foreground mb-2">Formação e Especializações:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Ortóptica e Ciências da Visão (Celso Lisboa)</li>
                    <li>A Criança com Baixa Visão e Deficiência Múltipla (Perkins School, EUA)</li>
                    <li>Distúrbios de Aprendizagem Relacionados à Visão / Síndrome de Irlen</li>
                    <li>Orientação e Mobilidade (CRER)</li>
                    <li>Métodos ABA, PECS e Hanen Program</li>
                  </ul>
                </div>

                <p className="italic text-primary font-medium">
                  "Minha missão é levar desenvolvimento e alívio aos pais. Que eles sintam confiança e esperança."
                </p>
              </div>
              
              {/* Seção Conheça a Casa */}
              <div className="mt-12 space-y-6">
                <h3 className="text-2xl font-bold text-primary border-b-2 border-secondary pb-2 inline-block">Conheça a Casa</h3>
                
                <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-video w-full bg-black relative group">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/LZLRMhL_a-M?rel=0" 
                    title="Conheça a Casa Érika Tanuri" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0"
                  ></iframe>
                </div>

                <div className="bg-white/60 p-6 rounded-[2rem] border border-primary/10">
                  <p className="text-muted-foreground leading-relaxed">
                    Um espaço pensado para acolher você e seu filho em cada detalhe. Aqui, cada ambiente foi planejado para ser acessível, confortável e inclusivo. Porque acreditamos que o cuidado só acontece de forma completa quando também acolhe o coração das famílias.
                  </p>
                </div>
              </div>

              {/* Fluxograma Metodologia */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-primary mb-6">Metodologia Érika Tanuri</h3>
                <p className="text-muted-foreground mb-8">
                  Muitas famílias chegam sem saber por onde começar. Por isso, nossa primeira consulta não é apenas uma avaliação: é um processo completo de compreensão da criança.
                </p>

                <div className="relative">
                  {/* Linha conectora vertical para mobile */}
                  <div className="absolute left-6 top-4 bottom-4 w-1 bg-secondary/30 md:hidden"></div>
                  
                  {/* Linha conectora horizontal para desktop */}
                  <div className="hidden md:block absolute top-6 left-4 right-4 h-1 bg-secondary/30"></div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                      { step: "1", title: "Acolher", desc: "Escutamos a história antes do laudo." },
                      { step: "2", title: "Avaliação Integrada", desc: "Analisamos visão, corpo, linguagem e comportamento." },
                      { step: "3", title: "Diagnóstico Funcional", desc: "O que reabilitar, tratar e prevenir." },
                      { step: "4", title: "Plano Terapêutico", desc: "Metas, frequência e direção clara." }
                    ].map((item, idx) => (
                      <div key={idx} className="relative flex md:flex-col items-start md:items-center gap-4 md:text-center bg-white md:bg-transparent p-4 md:p-0 rounded-xl shadow-sm md:shadow-none z-10">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shrink-0 shadow-lg border-4 border-white">
                          {item.step}
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground text-lg">{item.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 bg-secondary/20 p-6 rounded-2xl text-center">
                  <p className="text-primary font-medium text-lg">
                    "Você sai da avaliação entendendo exatamente o que seu filho precisa, com metas, frequência e direção."
                  </p>
                  <div className="mt-4">
                     <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                      <Button className="rounded-full px-8 font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg animate-pulse">
                        Agendar Avaliação Inicial
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SUMMARY */}
      <section id="servicos" className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              Atendimento <span className="text-primary">Multidisciplinar</span> Especializado
            </h2>
            <p className="text-muted-foreground text-lg">
              Nossa equipe atua de forma integrada para potenciar as habilidades visuais, motoras e cognitivas de crianças e adultos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Reabilitação Visual",
                desc: "Estimulação de foco, atenção e percepção para crianças com baixa visão e cegueira.",
                color: "bg-green-100 text-green-700"
              },
              {
                icon: Glasses,
                title: "Ortóptica",
                desc: "Exame da motilidade ocular e tratamento dos distúrbios sensoriais da visão binocular.",
                color: "bg-blue-100 text-blue-700"
              },
              {
                icon: Activity,
                title: "Estimulação Neurovisual",
                desc: "Fisioterapia especializada para Paralisia Cerebral, síndromes e TEA.",
                color: "bg-purple-100 text-purple-700"
              },
              {
                icon: MapPin,
                title: "Orientação e Mobilidade",
                desc: "Desenvolvimento da autonomia e locomoção segura para deficientes visuais.",
                color: "bg-orange-100 text-orange-700"
              },
              {
                icon: Users,
                title: "Terapia Ocupacional",
                desc: "Autonomia, coordenação motora e integração sensorial para o dia a dia.",
                color: "bg-pink-100 text-pink-700"
              },
              {
                icon: Brain,
                title: "Distúrbios de Aprendizagem",
                desc: "Tratamento de dificuldades escolares relacionadas à visão (ex: Síndrome de Irlen).",
                color: "bg-yellow-100 text-yellow-700"
              }
            ].map((service, idx) => (
              <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group overflow-hidden bg-background">
                <CardContent className="p-8">
                  <div className="h-40 flex items-center justify-center mb-6 bg-cream/30 rounded-3xl p-4 group-hover:bg-cream/50 transition-colors">
                    {idx === 0 && <img src="/images/amigurumi-eye-brand.png" alt="Olho Amigurumi" className="h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" />}
                    {idx === 1 && <img src="/images/amigurumi-patch-doll.png" alt="Ortóptica Amigurumi" className="h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" />}
                    {idx === 2 && <img src="/images/amigurumi-brain.png" alt="Estimulação Amigurumi" className="h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" />}
                    {idx === 3 && <img src="/images/amigurumi-walking-doll.png" alt="Mobilidade Amigurumi" className="h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" />}
                    {idx === 5 && <img src="/images/amigurumi-reading-doll.png" alt="Aprendizagem Amigurumi" className="h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" />}
                    {idx === 4 && <div className={`w-14 h-14 rounded-[2rem] ${service.color} flex items-center justify-center`}>
                      <service.icon className="w-7 h-7" />
                    </div>}
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-display text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* E-BOOK LEAD MAGNET */}
      <section id="ebook" className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-bold">
                  Material Gratuito para Pais
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold">
                  Guia Prático: Estimulando a Visão em Casa
                </h2>
                <p className="text-lg opacity-90">
                  Mora longe e não tem especialista por perto? Baixe nosso e-book "Desvendando o Mundo com Novos Olhos" e comece a estimular seu filho hoje mesmo com atividades práticas.
                </p>
                <ul className="space-y-2">
                  {[
                    "10 Atividades Práticas para Fazer em Casa",
                    "Cartões de Alto Contraste para Imprimir",
                    "Dicas para Identificar Sinais de Alerta"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <a href="/ebook-desvendando-o-mundo-v5.pdf" download className="w-full sm:w-auto">
                    <Button className="h-14 px-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold rounded-3xl shadow-lg w-full text-lg">
                      Baixar Manual Completo <Download className="ml-2 w-5 h-5" />
                    </Button>
                  </a>
                </div>
                <p className="text-xs opacity-70">Download direto e gratuito. Feito com amor para ajudar sua família.</p>
              </div>
              
              <div className="flex justify-center">
                <div className="relative w-64 aspect-[3/4] bg-white rounded-r-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center text-primary font-display font-bold text-center p-8 border-l-8 border-l-secondary">
                  <div className="space-y-4">
                    <span className="text-4xl">📚</span>
                    <p className="text-xl text-foreground">CAPA DO E-BOOK</p>
                    <p className="text-sm text-muted-foreground font-sans font-normal">Desvendando o Mundo com Novos Olhos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="depoimentos" className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              O que dizem as famílias
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "A melhor terapeuta visual de Goiânia. Minha filha começou a estimulação com nove meses e recebeu alta com oito anos. Profissional incrível!",
                author: "Mãe de Paciente",
                role: "Alta após 7 anos"
              },
              {
                text: "Um segundo lar, tia Erika pensou em tudo... Nas crianças e nas mães. A equipe é maravilhosa e super atenciosa. Parabéns!",
                author: "Família Silva",
                role: "Paciente há 2 anos"
              },
              {
                text: "Além do cuidado e carinho, nos dá a sensação de aconchego da nossa casa pelo cuidado que nossas crianças e as mães recebem!",
                author: "Pai de Paciente",
                role: "Paciente recente"
              }
            ].map((t, idx) => (
              <Card key={idx} className="bg-accent/30 border-none shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-6 text-yellow-400">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 inline-block fill-current" />)}
                  </div>
                  <p className="text-muted-foreground italic mb-6 flex-1">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center font-bold text-secondary-foreground">
                      {t.author[0]}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-foreground">{t.author}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="py-24 bg-white relative overflow-hidden">
        <div className="container text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
            Prontos para dar o primeiro passo?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Agende uma visita para conhecer nosso espaço no Setor Jaó e conversar sobre o desenvolvimento do seu filho. Sem compromisso, apenas acolhimento.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg shadow-xl shadow-primary/25 bg-[#25D366] hover:bg-[#128C7E] text-white w-full sm:w-auto">
                Falar no WhatsApp
              </Button>
            </a>
            <a href="https://goo.gl/maps/38TD7b7" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg border-2 w-full sm:w-auto">
                Ver Localização
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
