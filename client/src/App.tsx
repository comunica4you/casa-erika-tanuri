import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./components/Layout";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import NotificationDemo from "./pages/NotificationDemo";
import EbookLanding from "./pages/EbookLanding";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLeads from "./pages/AdminLeads";
import ThankYou from "./pages/ThankYou";

// Placeholder pages for development
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="container py-20 text-center">
    <h1 className="text-4xl font-display font-bold mb-4 text-primary">{title}</h1>
    <p className="text-xl text-muted-foreground mb-8">Esta página está em construção.</p>
    <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto animate-pulse flex items-center justify-center text-4xl">
      🚧
    </div>
  </div>
);
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/sobre" component={() => <PlaceholderPage title="Sobre a Érika" />} />
        <Route path="/servicos" component={() => <PlaceholderPage title="Nossos Serviços" />} />
        <Route path="/blog" component={() => <PlaceholderPage title="Blog Educativo" />} />
        <Route path="/videos" component={() => <PlaceholderPage title="Galeria de Vídeos" />} />
        <Route path="/ebook" component={EbookLanding} />
        <Route path="/contato" component={() => <PlaceholderPage title="Fale Conosco" />} />
        <Route path="/notificacoes" component={NotificationDemo} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/obrigado" component={ThankYou} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
