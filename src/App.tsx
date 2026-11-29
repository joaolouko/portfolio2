import Footer from "./layout/Footer";
import Header from "./layout/Header";
import Main from "./layout/Main";
import CrtOverlay from "./components/ui/CrtOverlay";
import './i18n';

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-ink font-sans">
      <Header />
      <Main />
      <Footer />
      <CrtOverlay />
    </div>
  );
}
