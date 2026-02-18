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
  MapPin,
  Zap,
  HeartPulse,
  Sparkles
} from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const createContactMessage = trpc.contactMessages.create.useMutation({
    onSuccess: () => {
      toast.success("✅ Mensagem enviada com sucesso!");
      setContactForm({ name: "", email: "", message: "" });
      setTimeout(() => {
        setLocation("/obrigado");
      }, 1000);
    },
    onError: (error) => {
      toast.error("❌ Erro ao enviar mensagem. Tente novamente.");
      console.error("Error sending contact message:", error);
    },
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("⚠️ Por favor, preencha todos os campos.");
      return;
    }

    createContactMessage.mutate(contactForm);
  };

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
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/lVqsEpKicJHVWIsz.png" 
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
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/ICauWqccVgwiAzKG.png" 
                  alt="Dra. Érika Tanuri - Especialista em Reabilitação Visual Infantil" 
                  className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-display font-bold text-xl">Desenvolvimento Global</p>
                  <p className="text-sm opacity-90 font-light">Suporte integral às necessidades da criança</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 md:bottom-auto md:left-auto md:translate-x-0 md:-bottom-6 md:-left-6 bg-white p-3 md:p-4 rounded-xl md:rounded-[2rem] shadow-xl animate-bounce-slow border border-primary/10">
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
          
          {/* Parte 1: Conheça a Casa (Prioridade Institucional) */}
          <div className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Nosso Espaço</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Conheça a Casa
              </h2>
              <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-video w-full bg-black relative group border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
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

              <div className="bg-white/60 p-8 rounded-[2rem] border border-primary/10 shadow-lg backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-primary mb-4">Um espaço pensado para acolher</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Aqui, cada ambiente foi planejado para ser acessível, confortável e inclusivo. Porque acreditamos que o cuidado só acontece de forma completa quando também acolhe o coração das famílias.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg mt-4">
                  Um lugar onde seu filho pode ser ele mesmo, e você pode encontrar o apoio que precisa.
                </p>
              </div>
            </div>
          </div>

          {/* Parte 2: Metodologia Érika Tanuri */}
          <div className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h3 className="text-2xl font-bold text-primary mb-4">Metodologia Érika Tanuri</h3>
              <p className="text-muted-foreground text-lg">
                Muitas famílias chegam sem saber por onde começar. Por isso, nossa primeira consulta não é apenas uma avaliação: é um processo completo de compreensão da criança.
              </p>
            </div>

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
                ].map((item, index) => (
                  <div key={index} className="relative z-10 bg-white p-6 rounded-2xl shadow-md border border-primary/10 hover:-translate-y-1 transition-transform duration-300 ml-12 md:ml-0">
                    <div className="absolute -left-16 md:-top-10 md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg border-4 border-white">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-primary mb-2 mt-2 md:mt-6 text-center md:text-center">{item.title}</h4>
                    <p className="text-sm text-muted-foreground text-center md:text-center">{item.desc}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center bg-secondary/20 p-6 rounded-2xl border border-secondary/30 max-w-2xl mx-auto">
                <p className="font-medium text-foreground text-lg">
                  Você sai da avaliação entendendo exatamente o que seu filho precisa.
                  <br/>
                  <span className="font-bold text-primary">É assim que começamos um tratamento seguro!</span>
                </p>
              </div>
            </div>
          </div>

          {/* Parte 3: A Especialista (Dra. Érika) */}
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
                    <li>Ludoterapia</li>
                    <li>A Criança com Baixa Visão e Deficiência Múltipla (Perkins School, EUA)</li>
                    <li>Distúrbios de Aprendizagem Relacionados à Visão / Síndrome de Irlen</li>
                    <li>Orientação e Mobilidade, Treino de Adaptação de Auxílios Ópticos</li>
                    <li>Métodos ABA, PECS e Programa Hanen</li>
                    <li>Neuromodulação TDCs</li>
                  </ul>
                </div>

                <p className="italic text-primary font-medium">
                  "Minha missão é levar desenvolvimento e alívio aos pacientes e seus pais. Focados no presente, sem tirar os olhos do futuro."
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicos" className="py-24 bg-white relative">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">O Que Oferecemos</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">Nossos Serviços</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Abordagem multidisciplinar para o desenvolvimento visual completo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/nYSbUZlusvfijYNI.png" 
                  alt="Olho de Amigurumi" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  Ortóptica e Reabilitação
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Estimulação da visão funcional para baixa visão, estrabismo e ambliopia. Focamos em maximizar o potencial visual de cada paciente.
                </p>
              </CardContent>
            </Card>
            
            {/* Service 2 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-primary/10 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/XgWteBYlSCGoxRrB.png" 
                  alt="Boneco com tapa-olho" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  Estimulação Neurovisual
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Tratamento focado na conexão entre olhos e cérebro. Ideal para casos de DVC (Deficiência Visual Cortical) e atrasos no desenvolvimento.
                </p>
              </CardContent>
            </Card>
            
            {/* Service 3 */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/DHXwTawSiASXmIYB.png" 
                  alt="Boneco lendo" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Glasses className="w-5 h-5 text-primary" />
                  Distúrbios de Aprendizagem
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Avaliação e intervenção em dificuldades de leitura e escrita relacionadas à visão, incluindo Síndrome de Irlen e Dislexia.
                </p>
              </CardContent>
            </Card>

             {/* Service 4 */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-primary/10 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/sfvxdosudUuWKwrw.png" 
                  alt="Amigurumi com bengala de cego" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Orientação e Mobilidade
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Desenvolvimento da autonomia e segurança na locomoção. Ensinamos a criança a explorar o mundo com confiança.
                </p>
              </CardContent>
            </Card>

             {/* Service 5 */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
               <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <img 
                   src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/vomHcpSVLfDaDJpQ.png" 
                   alt="Amigurumi fazendo atividade de terapia ocupacional" 
                   className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                 />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Terapia Ocupacional
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Integração sensorial e desenvolvimento de habilidades motoras finas para maior independência nas atividades diárias.
                </p>
              </CardContent>
            </Card>

             {/* Service 6 */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-primary/10 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/EGrqlJpLcoAvPbMM.png" 
                  alt="Cérebro amigurumi" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Neuropsicopedagogia
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Suporte especializado para potencializar a aprendizagem, considerando o funcionamento cerebral e visual da criança.
                </p>
              </CardContent>
            </Card>

             {/* Service 7 - Neuromodulação/TDCS */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <img 
                   src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/HrYcTFUBvhkYbuFG.png" 
                   alt="Amigurumi com headband de neuromodulação TDCS" 
                   className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                 />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Neuromodulação / TDCS
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Técnica avançada de estimulação cerebral não invasiva que potencializa a plasticidade neural, auxiliando na reabilitação visual e no desenvolvimento cognitivo.
                </p>
              </CardContent>
            </Card>

             {/* Service 8 - Musicoterapia */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-primary/10 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Au56RvEXWuEDyATXP8nG6M/sandbox/qONZhcx4moWawLTCORzGba-img-1_1771436614000_na1fn_YW1pZ3VydW1pLW11c2ljb3RlcmFwaWE.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQXU1NlJ2RVhXdUVEeUFUWFA4bkc2TS9zYW5kYm94L3FPTlpoY3g0bW9XYXdMVENPUnpHYmEtaW1nLTFfMTc3MTQzNjYxNDAwMF9uYTFmbl9ZVzFwWjNWeWRXMXBMVzExYzJsamIzUmxjbUZ3YVdFLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ccHpDAa8YAdreRvJ6g2xZ0y9Nj1AXW9SWsBkF4Oh~uPXNFEQn~Uq0nG-14MW7wcC0QdDdNy1xsv-I0CRLpVfpcBsKfNW78KZJ-Lf56C8KLKBplkeIDbIVg1oC5VZpKWw4wTx74mNO9opftPbQlgfCmDYpGzWeChmr7L7Zsol0YHEDVjnqryecTSDaFonyOH0Gc3Bw09bSxOv~tZFxJOeO6lClCotjHCytuw-4yS15VxnfTeLLwS~FY9vLPpBA6C49KC9vJINe7EZ66DBE7lkHphY-qyjNHs9UAGrMxKc~DyTjSKDMdqHBgJYR8j9mDggCuF9lhQbmW9m5R7gNwv9jQ__" 
                  alt="Amigurumi com fones de ouvido e violão" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Music className="w-5 h-5 text-primary" />
                  Musicoterapia / Terapia do Som
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Utilização terapêutica da música e do som para estimular o desenvolvimento sensorial, emocional e cognitivo da criança.
                </p>
              </CardContent>
            </Card>

             {/* Service 9 - Psicologia */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Au56RvEXWuEDyATXP8nG6M/sandbox/qONZhcx4moWawLTCORzGba-img-2_1771436625000_na1fn_YW1pZ3VydW1pLXBzaWNvbG9naWE.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQXU1NlJ2RVhXdUVEeUFUWFA4bkc2TS9zYW5kYm94L3FPTlpoY3g0bW9XYXdMVENPUnpHYmEtaW1nLTJfMTc3MTQzNjYyNTAwMF9uYTFmbl9ZVzFwWjNWeWRXMXBMWEJ6YVdOdmJHOW5hV0UucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Rq7aWaRulfiSg4ce6aoBCxfYdKEoCI3czcrCaIadtkyW8m1t4aixfQ1aRNkJVZUbr2k0ClxVKNmnCcoDlgcHchIqR0~pCAmJSvk-DskKuAlGSn5GrpAgfY0zTgG9uXHvogy5fwuvlOHffC~VohG~TPKD6vqPfbra0u~f-e29K1Kj1h8TIf8Y1xhQ9JuFKNj9CeM0rPHU98xQJ99VKogm2MuYAkkFoveS6DHxDfGrQSPKgfePk~G0Ql~IbbwllLjEVEinAQIgjiVWO-9ZiES3Ck23pHBGRD2vjYFV-wCVHMe7b-QWdr8BPjqImbDrS1mZDO~xILYw300pwg6ygpAjKw__" 
                  alt="Amigurumi segurando coração" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Psicologia
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Atendimento psicológico individual e suporte parental para lidar com os desafios emocionais do desenvolvimento infantil.
                </p>
              </CardContent>
            </Card>

             {/* Service 10 - Psicomotricidade */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-primary/10 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Au56RvEXWuEDyATXP8nG6M/sandbox/qONZhcx4moWawLTCORzGba-img-3_1771436618000_na1fn_YW1pZ3VydW1pLXBzaWNvbW90cmljaWRhZGU.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQXU1NlJ2RVhXdUVEeUFUWFA4bkc2TS9zYW5kYm94L3FPTlpoY3g0bW9XYXdMVENPUnpHYmEtaW1nLTNfMTc3MTQzNjYxODAwMF9uYTFmbl9ZVzFwWjNWeWRXMXBMWEJ6YVdOdmJXOTBjbWxqYVdSaFpHVS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Ex~JGHRz~Hl4D1GwMvaOaNX0594jq01mY4rcuDt~v5LHl9dOZ~HWU9FhkzpuyWAsixlnCBG~mLOOizgPN7MjNCjfJyT3u2DPeyl1M8qUBUeYjR1C5h-lKwuEonhaQN78WW2yQtPnTzGgpqs3ifafF87BJHQ2hTMQEQXwiCEgP-hPGlDkkUkmIM-9CFfFEvHiKGC8ZLVdqDP3upP7VikN1LgDINhR5NdWH4uPWVDxe4NUK6sV~K3vYMt-rUrLXjti0jHXh3bT0nj4zuv07GS1peWfxr5y2FvfI0CbNuhSd~i5jCQqSv8aLvkCZy6NjDXEgEGGqzBYMaBJBGAd9HLygw__" 
                  alt="Amigurumi em pose de equilíbrio" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Psicomotricidade
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Desenvolvimento da coordenação motora, equilíbrio e consciência corporal, integrando movimento e cognição.
                </p>
              </CardContent>
            </Card>

             {/* Service 11 - Suporte Integrativo à Saúde */}
             <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group bg-accent/10">
              <div className="h-48 overflow-hidden bg-secondary/20 relative flex items-center justify-center p-6">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <img 
                  src="https://private-us-east-1.manuscdn.com/sessionFile/Au56RvEXWuEDyATXP8nG6M/sandbox/qONZhcx4moWawLTCORzGba-img-4_1771436625000_na1fn_YW1pZ3VydW1pLXRlcmFwaWFzLWludGVncmF0aXZhcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQXU1NlJ2RVhXdUVEeUFUWFA4bkc2TS9zYW5kYm94L3FPTlpoY3g0bW9XYXdMVENPUnpHYmEtaW1nLTRfMTc3MTQzNjYyNTAwMF9uYTFmbl9ZVzFwWjNWeWRXMXBMWFJsY21Gd2FXRnpMV2x1ZEdWbmNtRjBhWFpoY3cucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=t-qdPQAL8fY~2VnnBvOunJfJjGDzmt~iUjVo-0~DA4F0FZdExtRkr5Lh1MNiX6VDkLAiBJoZRLwoK3St5r-t3kzHbiBxvBZc9pcCYAWAN72gDVwnMXZJf92RgzaT6SKBOfpM0sitHgpRIe-Yp14f7jVpqCka0ibb-hzvSaK9PkpBiHmIKOUnbMqWM7dfomwLTnwosHNKNAqpwUWoJQGEEMpMTWf79zlg6g4YLfgQozGyxTnqwEhlXPgdRrCbqheTt5~ClbmAqOnCLOZlag1fHEGoX-eQP0A3D3FVXM5QeGug-fYnI7EVlxHgBJWyrV41M-o8B0qWBk~JhA__" 
                  alt="Amigurumi com cristal e energia curativa" 
                  className="h-32 w-auto drop-shadow-xl transform group-hover:scale-110 transition-transform duration-500"
                />
               </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <HeartPulse className="w-5 h-5 text-primary" />
                  Suporte Integrativo à Saúde
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Terapias complementares como Ozonioterapia e Laserterapia para potencializar a recuperação e o bem-estar geral.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* EBOOK SECTION */}
      <section id="ebook" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-[3rem] p-8 md:p-12 border border-white/20 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-bold text-xs uppercase tracking-wider mb-4">
                  <Star className="w-4 h-4" />
                  <span>Material Gratuito Exclusivo</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight">
                  Desvendando o Mundo com Novos Olhos
                </h2>
                
                <p className="text-lg opacity-90 leading-relaxed">
                  Um guia completo para mães e pais. Aprenda atividades práticas de estimulação visual para fazer em casa, entenda os diagnósticos e ganhe confiança no cuidado com seu filho.
                </p>
                
                <ul className="space-y-3">
                  {[
                    "10 Atividades práticas passo a passo",
                    "Cartões de alto contraste para imprimir",
                    "Entendendo o diagnóstico (Baixa Visão, DVC)",
                    "Dicas de ambiente e rotina"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="pt-6">
                  <Link href="/ebook">
                    <Button size="lg" className="rounded-full px-8 text-lg h-16 bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                      <ArrowRight className="mr-3 w-6 h-6" />
                      Saiba Mais
                    </Button>
                  </Link>
                  <p className="mt-4 text-sm opacity-70 text-center sm:text-left">
                    *Acesse a página de captura para baixar o e-book
                  </p>
                </div>
              </div>
              
              <div className="relative flex justify-center">
                <div className="relative w-3/4 aspect-[3/4] rotate-3 hover:rotate-0 transition-all duration-500">
                  <div className="absolute inset-0 bg-black/20 rounded-2xl blur-xl transform translate-y-4"></div>
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/DzYPDzAQbWaoCBdV.png" 
                    alt="Capa do E-book Desvendando o Mundo" 
                    className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white/20 relative z-10"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute top-2 right-2 md:-top-6 md:-right-6 bg-secondary text-secondary-foreground w-20 h-20 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-lg animate-pulse border-4 border-white z-20">
                    <span className="text-lg md:text-2xl">GRÁTIS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="depoimentos" className="py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Depoimentos</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">Histórias que Inspiram</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                role: "Mãe do Pedro (4 anos)",
                text: "A Dra. Érika transformou nossa vida. Antes do tratamento, o Pedro não fixava o olhar. Hoje ele interage, brinca e sorri olhando nos nossos olhos. A Casa é nosso refúgio!",
                rating: 5
              },
              {
                name: "Ana Oliveira",
                role: "Mãe da Sofia (2 anos)",
                text: "O material do e-book foi meu primeiro passo. As atividades são simples e funcionam! Depois agendamos a consulta e foi a melhor decisão. Gratidão eterna.",
                rating: 5
              },
              {
                name: "Carla Santos",
                role: "Mãe do Lucas (6 anos)",
                text: "A abordagem multidisciplinar fez toda diferença. Não tratam só a visão, olham a criança como um todo. O Lucas evoluiu muito na escola depois da terapia.",
                rating: 5
              }
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-lg bg-accent/20 hover:bg-accent/30 transition-colors">
                <CardContent className="p-8 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">"{item.text}"</p>
                  <div className="pt-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xl">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Perguntas Frequentes</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">Dúvidas Comuns sobre Reabilitação Visual Infantil</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Reunimos as principais questões que recebemos de mães e pais para ajudá-lo a entender melhor nosso trabalho.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                question: "Quais são os sinais de alerta de problemas visuais em bebês e crianças?",
                answer: "Alguns sinais importantes incluem: não seguir objetos com o olhar após 3 meses, não fixar o olhar no rosto dos pais, estrabismo persistente após 6 meses, sensibilidade excessiva à luz, aproximar muito os objetos dos olhos, inclinação constante da cabeça, esfregar os olhos frequentemente, ou atraso no desenvolvimento motor. Se observar qualquer um desses sinais, é importante buscar avaliação especializada."
              },
              {
                question: "Qual a diferença entre baixa visão e cegueira?",
                answer: "A baixa visão é uma condição em que a pessoa tem redução significativa da capacidade visual que não pode ser totalmente corrigida com óculos, lentes de contato ou cirurgia, mas ainda possui visão residual útil. Já a cegueira é caracterizada pela ausência total ou quase total de visão. Ambas as condições se beneficiam de reabilitação visual especializada, que ensina a criança a usar ao máximo sua capacidade visual residual."
              },
              {
                question: "Quando devo procurar um especialista em reabilitação visual?",
                answer: "Recomendamos buscar avaliação especializada assim que houver suspeita ou diagnóstico de alteração visual, independentemente da idade da criança. Quanto mais cedo iniciar a reabilitação, melhores os resultados, pois aproveitamos a plasticidade cerebral infantil. Mesmo bebês de poucos meses podem se beneficiar de estimulação visual adequada."
              },
              {
                question: "Como funciona a reabilitação visual?",
                answer: "A reabilitação visual é um processo terapêutico que ensina a criança a usar sua visão residual de forma eficiente. Utilizamos técnicas de estimulação visual, treino de habilidades visuais, adaptações ambientais e recursos de tecnologia assistiva. O trabalho é individualizado, respeitando as necessidades e potencialidades de cada criança, sempre em parceria com a família."
              },
              {
                question: "Qual a idade ideal para começar o tratamento?",
                answer: "Não existe idade mínima ou máxima para iniciar a reabilitação visual. Porém, quanto mais cedo começarmos, melhor, pois o cérebro infantil tem maior plasticidade neural nos primeiros anos de vida. Mesmo assim, crianças maiores, adolescentes e adultos também se beneficiam significativamente do processo de reabilitação visual."
              },
              {
                question: "Quanto tempo dura o tratamento e qual a frequência das sessões?",
                answer: "A duração e frequência variam conforme cada caso. Geralmente, recomendamos sessões semanais ou quinzenais, com duração de 45 a 60 minutos. O tempo total de tratamento depende da condição visual, idade da criança, objetivos estabelecidos e resposta à terapia. Durante a avaliação inicial, elaboramos um plano terapêutico personalizado com estimativa de tempo e frequência."
              },
              {
                question: "O que é Deficiência Visual Cortical (DVC)?",
                answer: "A Deficiência Visual Cortical (DVC), também chamada de CVI (Cortical Visual Impairment), é uma alteração visual causada por lesão ou disfunção nas áreas cerebrais responsáveis pelo processamento visual. Os olhos funcionam normalmente, mas o cérebro tem dificuldade em interpretar as informações visuais. É uma das principais causas de deficiência visual em crianças e responde muito bem à reabilitação visual especializada."
              },
              {
                question: "A família participa do processo de reabilitação?",
                answer: "Sim! A participação da família é fundamental para o sucesso da reabilitação. Orientamos pais e cuidadores sobre atividades de estimulação visual que podem ser realizadas em casa, adaptações ambientais necessárias e estratégias para facilitar o desenvolvimento visual da criança no dia a dia. A continuidade do trabalho em casa potencializa os resultados obtidos nas sessões."
              }
            ].map((faq, index) => (
              <details key={index} className="group bg-white rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden border border-primary/10">
                <summary className="cursor-pointer p-6 font-bold text-lg text-foreground flex items-center justify-between hover:bg-primary/5 transition-colors">
                  <span className="pr-4">{faq.question}</span>
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              Ainda tem dúvidas? Estamos aqui para ajudar!
            </p>
            <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-lg">
                Falar com a Dra. Érika
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contato" className="py-24 bg-gradient-to-t from-primary/10 to-background relative">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[3rem] shadow-2xl overflow-hidden">
            <div className="p-12 space-y-8 bg-primary text-primary-foreground">
              <div>
                <h2 className="text-3xl font-display font-bold mb-4">Vamos conversar?</h2>
                <p className="opacity-90 text-lg">
                  Estamos prontos para acolher sua família. Entre em contato para agendar uma avaliação ou tirar dúvidas.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Endereço</h4>
                    <p className="opacity-90">Rua J3, num 42, QD14, LT16<br/>Setor Jaó, Goiânia - GO</p>
                    <a 
                      href="https://share.google/MnlrivfcljP0FmxnZ" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-secondary font-bold hover:underline"
                    >
                      Ver no Google Maps →
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Contato</h4>
                    <p className="opacity-90">(62) 99988-4398</p>
                    <p className="opacity-90">contato@casaerikatanuri.com.br</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8">
                <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full bg-white text-primary hover:bg-secondary hover:text-secondary-foreground font-bold h-14 rounded-full text-lg shadow-lg">
                    Falar no WhatsApp
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="p-12 flex flex-col justify-center">
               <h3 className="text-2xl font-bold text-primary mb-6">Envie uma mensagem</h3>
               <form className="space-y-4" onSubmit={handleContactSubmit}>
                 <div className="space-y-2">
                   <label htmlFor="name" className="text-sm font-medium text-foreground">Nome</label>
                   <input 
                     type="text" 
                     id="name" 
                     value={contactForm.name}
                     onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                     className="w-full p-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                     placeholder="Seu nome"
                     required
                   />
                 </div>
                 <div className="space-y-2">
                   <label htmlFor="email" className="text-sm font-medium text-foreground">E-mail</label>
                   <input 
                     type="email" 
                     id="email" 
                     value={contactForm.email}
                     onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                     className="w-full p-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                     placeholder="seu@email.com"
                     required
                   />
                 </div>
                 <div className="space-y-2">
                   <label htmlFor="message" className="text-sm font-medium text-foreground">Mensagem</label>
                   <textarea 
                     id="message" 
                     rows={4} 
                     value={contactForm.message}
                     onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                     className="w-full p-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                     placeholder="Como podemos ajudar?"
                     required
                   ></textarea>
                 </div>
                 <Button 
                   type="submit" 
                   className="w-full rounded-full h-12 font-bold text-lg"
                   disabled={createContactMessage.isPending}
                 >
                   {createContactMessage.isPending ? "Enviando..." : "Enviar Mensagem"}
                 </Button>
               </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
