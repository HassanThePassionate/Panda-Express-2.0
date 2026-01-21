import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import MenuItem from "./pages/MenuItem";
import MenuPrices from "./pages/MenuPrices";
import Allergens from "./pages/Allergens";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ThankYou from "./pages/ThankYou";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import HealthyOrderingGuide from "./pages/HealthyOrderingGuide";
import LowCaloriesOptions from "./pages/LowCaloriesOptions";
import HighProteinsMeals from "./pages/HighProteinsMeals";
import Guides from "./pages/Guides";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/item/:id" element={<MenuItem />} />
          <Route path="/panda-express-menu" element={<MenuPrices />} />
          <Route path="/panda-express-allergen-menu" element={<Allergens />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/healthy-ordering-guide" element={<HealthyOrderingGuide />} />
          <Route path="/guides/low-calories-options" element={<LowCaloriesOptions />} />
          <Route path="/guides/high-proteins-meals" element={<HighProteinsMeals />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
