import { Navigate, Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import Contact from "./pages/Contact.tsx";
import Methodologie from "./pages/Methodologie.tsx";
import Offres from "./pages/Offres.tsx";
import NotFound from "./pages/NotFound.tsx";
import Eligibilite from "./pages/Eligibilite.tsx";
import EntreprisesLabellisees from "./pages/EntreprisesLabellisees.tsx";
import MentionsLegales from "./pages/MentionsLegales.tsx";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite.tsx";
import GestionCookies from "./pages/GestionCookies.tsx";
import Benchmark from "./pages/Benchmark.tsx";
import Conseil from "./pages/Conseil.tsx";
import Formations from "./pages/Formations.tsx";
import Conferences from "./pages/Conferences.tsx";
import Ressources from "./pages/Ressources.tsx";
import Article from "./pages/Article.tsx";
import FormationDetail from "./pages/FormationDetail.tsx";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/offres" element={<Offres />} />
    <Route path="/methodologie" element={<Methodologie />} />
    <Route path="/eligibilite" element={<Eligibilite />} />
    <Route path="/entreprises-labellisees" element={<EntreprisesLabellisees />} />
    <Route path="/mentions-legales" element={<MentionsLegales />} />
    <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
    <Route path="/gestion-cookies" element={<GestionCookies />} />
    <Route path="/benchmark" element={<Benchmark />} />
    <Route path="/conseil" element={<Conseil />} />
    <Route path="/formations" element={<Formations />} />
    <Route path="/formations/:slug" element={<FormationDetail />} />
    <Route path="/conferences" element={<Conferences />} />
    <Route path="/ressources" element={<Ressources />} />
    <Route path="/ressources/:slug" element={<Article />} />
    {/* Redirects for old URLs still indexed by search engines.
        Inside the language-prefixed basename, so they work as /en/labellisation, etc. */}
    <Route path="/labellisation" element={<Navigate to="/methodologie" replace />} />
    <Route path="/a-propos" element={<Navigate to="/" replace />} />
    <Route path="/configuration" element={<Navigate to="/" replace />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
