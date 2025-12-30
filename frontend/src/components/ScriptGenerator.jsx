import { useState } from 'react';
import ScriptForm from '@/components/ScriptForm';
import ScriptResults from '@/components/ScriptResults';
import CreativeEffects from '@/components/CreativeEffects';
import { generateScriptIdeas } from '@/utils/scriptGenerator';
import { toast } from 'sonner';

export const ScriptGenerator = ({ generatedScripts, setGeneratedScripts }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (formData) => {
    setIsGenerating(true);
    
    try {
      // Simulate AI generation delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate script ideas
      const scripts = generateScriptIdeas(formData);
      setGeneratedScripts(scripts);
      
      toast.success('Script ideas generated successfully!', {
        description: `Generated ${scripts.length} unique script ideas.`,
      });
    } catch (error) {
      toast.error('Generation failed', {
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Form */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ScriptForm 
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>
          
          {/* Right: Results */}
          <div>
            <ScriptResults 
              scripts={generatedScripts}
              isGenerating={isGenerating}
            />
          </div>
        </div>

        {/* Creative Effects Section - Full Width Below */}
        <div className="mt-12">
          <CreativeEffects />
        </div>
      </div>
    </section>
  );
};

export default ScriptGenerator;