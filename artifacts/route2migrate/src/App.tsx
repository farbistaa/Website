// artifacts/route2migrate/src/App.tsx
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "@/components/ScrollToTop";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/Home";
import ServicesPage from "@/pages/Services";
import AboutPage from "@/pages/About";
import ContactPage from "@/pages/Contact";
import BlogPage from "@/pages/Blog";
import BlogPostPage from "@/pages/BlogPost";


// Blogging pages imports
import StudyPermit from "@/pages/blogging/StudyPermit";
import ExpressEntry from "@/pages/blogging/ExpressEntry";
import SchengenVisa from "@/pages/blogging/Schengen";
import SOWP from "@/pages/blogging/SOWP";
import SuperVisa from "@/pages/blogging/SuperVisa";
import VisitorVisa from "@/pages/blogging/TRV";
import WorkPermit from "@/pages/blogging/WorkPermit";
import Application from "@/pages/blogging/Application";
import Consultation from "@/pages/blogging/Consultation";
import PNP from "@/pages/blogging/PNP";
import LanguageTestPrep from "@/pages/blogging/LanguageCourse";
import BusinessMigration from "@/pages/blogging/BusinessMigration";
import ECA from "@/pages/blogging/ECA"
import Sponsorship from "@/pages/blogging/Sponsorship";
import CELPIP from "@/pages/blogging/CELPIP";
import CelpipInstructor from "@/pages/blogging/CelpipInstructor";



const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/study-permits" component={StudyPermit} />
      <Route path="/express-entry" component={ExpressEntry} />
      <Route path="/schengen-visa" component={SchengenVisa} />
      <Route path="/super-visa" component={SuperVisa} />
      <Route path="/sowp" component={SOWP} />
      <Route path="/visitor-visa" component={VisitorVisa} />
      <Route path="/work-permits" component={WorkPermit} />
      <Route path="/application" component={Application} />
      <Route path="/immigration-consultation" component={Consultation} />
      <Route path="/pnp" component={PNP} />
      <Route path="/language-course" component={LanguageTestPrep} />
      <Route path="/business-immigration" component={BusinessMigration} />
      <Route path="/application-review" component={Application} />
      <Route path="/eca" component={ECA} />
      <Route path="/family-sponsorship" component={Sponsorship} />
      <Route path="/celpip" component={CELPIP} />
      <Route path="/celpip/instructor/:slug" component={CelpipInstructor} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
          <ScrollToTop /> 
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;