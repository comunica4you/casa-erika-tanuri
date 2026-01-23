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
  PlayCircle
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-background to-accent/30">
        {/* Abstract organic shapes background */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-50"></div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/30 text-secondary-foreground font-medium text-sm">
                <Heart className="w-4 h-4 fill-secondary-foreground" />
                <span>Acolhimento, Ciência e Amor</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
                Novos olhos para <br/>
                <span className="text-primary relative inline-block">
                  desvendar o mundo
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                Na Casa Érika Tanuri, unimos reabilitação visual especializada e desenvolvimento infantil integrado. Um espaço onde cada criança é respeitada em seu tempo e cada família é acolhida com cuidado.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                  Agendar Avaliação
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 border-2 hover:bg-accent/50">
                  <PlayCircle className="mr-2 w-5 h-5 text-primary" />
                  Conheça a Casa
                </Button>
              </div>
              
              <div className="pt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-bold overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i*123}`} alt="Avatar" />
                    </div>
                  ))}
                </div>
                <p>Mais de <span className="font-bold text-foreground">500 famílias</span> atendidas</p>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-1000 delay-200">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="/images/hero-bg.jpg" 
                  alt="Terapeuta interagindo com criança" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-display font-bold text-xl">Desenvolvimento com Afeto</p>
                  <p className="text-sm opacity-90">Especialistas em Baixa Visão e Autismo</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Star className="w-6 h-6 text-green-600 fill-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Referência</p>
                    <p className="text-xs text-muted-foreground">em Goiânia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SUMMARY */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              Um olhar completo para o <span className="text-secondary-foreground">desenvolvimento</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Nossa equipe multidisciplinar atua de forma integrada para potenciar as habilidades do seu filho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Reabilitação Visual",
                desc: "Estimulação de foco, atenção e percepção para crianças com baixa visão.",
                color: "bg-blue-100 text-blue-600"
              },
              {
                icon: Brain,
                title: "Neuropsicopedagogia",
                desc: "Avaliação e intervenção nos processos de aprendizagem e cognitivos.",
                color: "bg-purple-100 text-purple-600"
              },
              {
                icon: Users,
                title: "Terapia Ocupacional",
                desc: "Autonomia, coordenação motora e integração sensorial para o dia a dia.",
                color: "bg-orange-100 text-orange-600"
              },
              {
                icon: Music,
                title: "Musicoterapia",
                desc: "Expressão e comunicação através da música para desenvolvimento sensorial.",
                color: "bg-pink-100 text-pink-600"
              },
              {
                icon: CheckCircle2,
                title: "Fisioterapia Motora",
                desc: "Desenvolvimento motor global, equilíbrio e força muscular.",
                color: "bg-green-100 text-green-600"
              },
              {
                icon: Heart,
                title: "Acolhimento Familiar",
                desc: "Suporte emocional e orientação para pais e cuidadores em toda a jornada.",
                color: "bg-red-100 text-red-600"
              }
            ].map((service, idx) => (
              <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group overflow-hidden">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-display">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                  <Link href="/servicos">
                    <a className="inline-flex items-center mt-4 text-sm font-bold text-primary hover:underline">
                      Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 bg-accent/30 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/30 rounded-full blur-2xl"></div>
              <img 
                src="/images/about-erika.jpg" 
                alt="Érika Tanuri" 
                className="rounded-[2rem] shadow-2xl w-full h-auto object-cover relative z-10"
              />
              <div className="absolute -bottom-10 -right-10 w-full h-full border-4 border-primary/20 rounded-[2rem] -z-0 transform translate-x-4 translate-y-4"></div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Quem Somos</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Muito prazer, sou <br/>
                <span className="text-primary">Érika Tanuri</span>
              </h2>
              
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Sou fisioterapeuta especializada em Ortóptica e Ciências da Visão, mas antes de tudo, sou apaixonada pelo potencial de cada criança.
                </p>
                <p>
                  Acredito que a visão é a porta de entrada para o mundo, mas o afeto é a chave que a destranca. Por isso, criei a Casa Érika Tanuri: um lugar onde a ciência de ponta encontra o calor de um lar.
                </p>
                <p>
                  Aqui, não tratamos apenas diagnósticos. Cuidamos de pessoas, acolhemos famílias e celebramos cada pequena grande vitória do desenvolvimento.
                </p>
              </div>
              
              <div className="pt-4">
                <Button variant="default" size="lg" className="rounded-full px-8">
                  Conheça Nossa História
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E-BOOK LEAD MAGNET */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-bold">
                  Material Gratuito
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold">
                  Guia Prático: Estimulando a Visão em Casa
                </h2>
                <p className="text-lg opacity-90">
                  Baixe nosso e-book exclusivo "Desvendando o Mundo com Novos Olhos" e aprenda 10 técnicas simples para ajudar no desenvolvimento visual do seu filho hoje mesmo.
                </p>
                <ul className="space-y-2">
                  {[
                    "Sinais de alerta para baixa visão",
                    "Brincadeiras que estimulam o foco",
                    "Como adaptar o ambiente doméstico"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input 
                      type="email" 
                      placeholder="Seu melhor e-mail" 
                      className="w-full h-12 px-4 rounded-xl bg-white text-foreground border-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                  <Button className="h-12 px-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold rounded-xl shadow-lg">
                    Baixar Agora <Download className="ml-2 w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs opacity-70">Respeitamos sua privacidade. Zero spam.</p>
              </div>
              
              <div className="flex justify-center">
                <div className="relative w-64 aspect-[3/4] bg-white rounded-r-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center text-primary font-display font-bold text-center p-8 border-l-8 border-l-secondary">
                  <div className="space-y-4">
                    <span className="text-4xl">📚</span>
                    <p className="text-xl">CAPA DO E-BOOK</p>
                    <p className="text-sm text-muted-foreground font-sans font-normal">Desvendando o Mundo com Novos Olhos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-background">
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
              <Card key={idx} className="bg-accent/20 border-none shadow-sm">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-6 text-primary">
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
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
            Prontos para dar o primeiro passo?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Agende uma visita para conhecer nosso espaço e conversar sobre o desenvolvimento do seu filho. Sem compromisso, apenas acolhimento.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg shadow-xl shadow-primary/25">
              Falar no WhatsApp
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg">
              Ver Localização
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
