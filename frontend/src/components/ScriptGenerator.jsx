import { useState } from 'react';
import ScriptForm from '@/components/ScriptForm';
import ScriptResults from '@/components/ScriptResults';
import CreativeEffects from '@/components/CreativeEffects';
import { generateScriptsWithAI } from '@/utils/api';
import { toast } from 'sonner';

export const ScriptGenerator = ({ generatedScripts, setGeneratedScripts }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (formData) => {
    setIsGenerating(true);
    
    try {
      // Call real AI API
      toast.info('Generating scripts with Gemini AI...', {
        description: 'This may take a few seconds.',
      });
      
      const scripts = await generateScriptsWithAI(formData);
      setGeneratedScripts(scripts);
      
      toast.success('AI-powered scripts generated!', {
        description: `Generated ${scripts.length} unique creative script ideas using Gemini 2.5.`,
      });
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Generation failed', {
        description: error.response?.data?.detail || 'Failed to connect to AI service. Please try again.',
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