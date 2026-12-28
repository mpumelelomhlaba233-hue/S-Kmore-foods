import { useEffect, useState } from 'react';
import { AboutAndMenu } from './components/AboutAndMenu';
import { EnquiryAndVisit } from './components/EnquiryAndVisit';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ListingEditorModal } from './components/ListingEditorModal';
import {
  OwnerCustomizations,
  getStoreStatusSAST,
  loadCustomizations,
  saveCustomizations,
} from './data/business';

export default function App() {
  const [customizations, setCustomizations] = useState<OwnerCustomizations>(() =>
    loadCustomizations()
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [status, setStatus] = useState(() => getStoreStatusSAST());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getStoreStatusSAST());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  function handleSaveCustomizations(updated: OwnerCustomizations) {
    setCustomizations(updated);
    saveCustomizations(updated);
  }

  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#162620]">
      <Header />

      <main>
        <Hero status={status} />
        <AboutAndMenu
          customizations={customizations}
          onOpenEditor={() => setEditorOpen(true)}
        />
        <EnquiryAndVisit status={status} />
      </main>

      <Footer
        customizations={customizations}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <ListingEditorModal
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        customizations={customizations}
        onSave={handleSaveCustomizations}
      />
    </div>
  );
}
