import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

import Home from "@/pages/home";
import Collection from "@/pages/collection";
import ArtworkDetail from "@/pages/artwork-detail";
import About from "@/pages/about";
import Viewing from "@/pages/viewing";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import IntroOverlay from "@/components/IntroOverlay";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/collection" component={Collection} />
      <Route path="/collection/:id" component={ArtworkDetail} />
      <Route path="/about" component={About} />
      <Route path="/viewing" component={Viewing} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="text-[#1C1C1C] min-h-screen selection:bg-[#BFA37A] selection:text-white relative">
            <IntroOverlay />
            <ScrollToTop />
            <div className="relative" style={{ zIndex: 10 }}>
              <Navbar />
              <main>
                <Router />
              </main>
            </div>
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
