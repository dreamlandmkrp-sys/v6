import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ScriptGenerator from '@/components/ScriptGenerator';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [generatedScripts, setGeneratedScripts] = useState([]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <main className="flex-1">
        <ScriptGenerator 
          generatedScripts={generatedScripts}
          setGeneratedScripts={setGeneratedScripts}
        />
      </main>
      <Footer />
    </div>
  );
}