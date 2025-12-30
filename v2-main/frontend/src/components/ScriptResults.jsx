import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Copy, Check, FileJson, RefreshCw, Camera } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { generateSceneFramePrompts } from '@/utils/framePromptGenerator';

export const ScriptResults = ({ scripts, isGenerating }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedJsonIndex, setCopiedJsonIndex] = useState(null);
  const [copiedScenes, setCopiedScenes] = useState({});
  const [copiedFramePrompts, setCopiedFramePrompts] = useState({});

  const copyToClipboard = (text, index, isJson = false) => {
    navigator.clipboard.writeText(text);
    
    if (isJson) {
      setCopiedJsonIndex(index);
      setTimeout(() => setCopiedJsonIndex(null), 2000);
      toast.success('JSON copied to clipboard');
    } else {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
      toast.success('Script copied to clipboard');
    }
  };

  const copySceneToClipboard = (text, scriptIdx, sceneIdx) => {
    navigator.clipboard.writeText(text);
    const key = `${scriptIdx}-${sceneIdx}`;
    setCopiedScenes(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedScenes(prev => ({ ...prev, [key]: false }));
    }, 2000);
    toast.success('Scene copied to clipboard');
  };

  const copyFramePrompt = (text, scriptIdx, sceneIdx, type) => {
    navigator.clipboard.writeText(text);
    const key = `${scriptIdx}-${sceneIdx}-${type}`;
    setCopiedFramePrompts(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedFramePrompts(prev => ({ ...prev, [key]: false }));
    }, 2000);
    toast.success(`${type === 'start' ? 'Start' : 'Final'} frame prompt copied!`);
  };

  const formatScriptText = (script) => {
    let text = `${script.script_title}\n`;
    text += `Mode: ${script.mode} | Tone: ${script.tone} | Style: ${script.visual_style}\n\n`;
    
    script.scenes.forEach((scene, idx) => {
      text += `Scene ${scene.scene_number} (${scene.duration_seconds}s):\n`;
      text += `${scene.description}\n\n`;
      if (scene.character_actions) {
        text += `Actions: ${scene.character_actions}\n`;
      }
      if (scene.on_screen_text) {
        text += `On-screen: "${scene.on_screen_text}"\n`;
      }
      if (scene.dialogue_or_voiceover) {
        text += `Dialogue: "${scene.dialogue_or_voiceover}"\n`;
      }
      if (idx < script.scenes.length - 1) {
        text += `\n---\n\n`;
      }
    });
    
    return text;
  };

  const formatSceneText = (scene) => {
    let text = `Scene ${scene.scene_number} (${scene.duration_seconds}s):\n`;
    text += `${scene.description}\n\n`;
    if (scene.character_actions) {
      text += `Actions: ${scene.character_actions}\n`;
    }
    if (scene.on_screen_text) {
      text += `On-screen: "${scene.on_screen_text}"\n`;
    }
    if (scene.dialogue_or_voiceover) {
      text += `Dialogue: "${scene.dialogue_or_voiceover}"\n`;
    }
    return text;
  };

  if (isGenerating) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Generated Scripts</h2>
          <Badge variant="outline" className="animate-pulse-subtle">
            Generating...
          </Badge>
        </div>
        
        {[1, 2, 3].map((i) => (
          <Card key={i} className="shadow-md">
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2 mt-2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (scripts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
          <FileJson className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          No scripts yet
        </h3>
        <p className="text-muted-foreground text-center max-w-md">
          Fill out the form and click "Generate Scripts" to create amazing video script ideas.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Generated Scripts</h2>
        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
          {scripts.length} {scripts.length === 1 ? 'script' : 'scripts'}
        </Badge>
      </div>

      {scripts.map((script, scriptIdx) => (
        <Card key={scriptIdx} className="shadow-lg border-border/50 hover:shadow-xl transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-xl mb-2">{script.script_title}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {script.mode}
                  </Badge>
                  <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                    {script.tone}
                  </Badge>
                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                    {script.visual_style}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(JSON.stringify(script, null, 2), scriptIdx, true)}
                  className="shrink-0"
                  title="Copy as JSON"
                >
                  {copiedJsonIndex === scriptIdx ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      <span className="text-xs">Copied</span>
                    </>
                  ) : (
                    <>
                      <FileJson className="w-4 h-4 mr-1" />
                      <span className="text-xs">JSON</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {script.scenes.map((scene, sceneIdx) => {
                // Generate frame prompts for this scene
                const visualStyle = script.visual_style.toLowerCase().replace(/\s+/g, '-');
                const tone = script.tone.toLowerCase().replace(/\s+/g, '-');
                const framePrompts = generateSceneFramePrompts(scene, visualStyle, tone);
                const sceneKey = `${scriptIdx}-${sceneIdx}`;
                const startFrameKey = `${scriptIdx}-${sceneIdx}-start`;
                const finalFrameKey = `${scriptIdx}-${sceneIdx}-final`;
                
                return (
                  <div key={sceneIdx}>
                    {sceneIdx > 0 && <Separator className="my-6" />}
                    
                    <div className="space-y-3">
                      {/* Scene header with copy buttons */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">{scene.scene_number}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">Scene {scene.scene_number}</h4>
                            <p className="text-xs text-muted-foreground">{scene.duration_seconds} seconds</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copySceneToClipboard(formatSceneText(scene), scriptIdx, sceneIdx)}
                            className="shrink-0"
                            title="Copy scene as text"
                          >
                            {copiedScenes[sceneKey] ? (
                              <>
                                <Check className="w-3 h-3 mr-1" />
                                <span className="text-xs">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 mr-1" />
                                <span className="text-xs">Copy</span>
                              </>
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copySceneToClipboard(JSON.stringify(scene, null, 2), scriptIdx, `${sceneIdx}-json`)}
                            className="shrink-0"
                            title="Copy scene as JSON"
                          >
                            {copiedScenes[`${sceneKey}-json`] ? (
                              <>
                                <Check className="w-3 h-3 mr-1" />
                                <span className="text-xs">Copied</span>
                              </>
                            ) : (
                              <>
                                <FileJson className="w-3 h-3 mr-1" />
                                <span className="text-xs">JSON</span>
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <div className="pl-11">
                        <p className="text-sm text-foreground leading-relaxed mb-3">
                          {scene.description}
                        </p>
                        
                        {/* Character actions */}
                        {scene.character_actions && (
                          <div className="mb-2">
                            <span className="text-xs font-medium text-muted-foreground">Actions: </span>
                            <span className="text-sm text-foreground">{scene.character_actions}</span>
                          </div>
                        )}
                        
                        {/* On-screen text */}
                        {scene.on_screen_text && (
                          <div className="mb-2 p-2 rounded-md bg-muted/50 border border-border/50">
                            <span className="text-xs font-medium text-muted-foreground">On-screen: </span>
                            <span className="text-sm text-foreground italic">"{scene.on_screen_text}"</span>
                          </div>
                        )}
                        
                        {/* Dialogue */}
                        {scene.dialogue_or_voiceover && (
                          <div className="p-2 rounded-md bg-primary/5 border border-primary/10">
                            <span className="text-xs font-medium text-primary">Dialogue: </span>
                            <span className="text-sm text-foreground">"{scene.dialogue_or_voiceover}"</span>
                          </div>
                        )}

                        {/* Frame Prompts Section */}
                        <div className="mt-4 space-y-3 pt-3 border-t border-border/50">
                          
                          {/* Start Frame Prompt */}
                          <div className="bg-gradient-to-br from-blue-500/5 to-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Camera className="w-3 h-3 text-blue-600" />
                                <span className="text-xs font-semibold text-blue-700">Start Frame - Image Prompt</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2"
                                onClick={() => copyFramePrompt(framePrompts.startFrame, scriptIdx, sceneIdx, 'start')}
                              >
                                {copiedFramePrompts[startFrameKey] ? (
                                  <Check className="w-3 h-3 text-green-600" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </Button>
                            </div>
                            <p className="text-xs text-foreground/80 leading-relaxed">
                              {framePrompts.startFrame}
                            </p>
                          </div>

                          {/* Final Frame Prompt */}
                          <div className="bg-gradient-to-br from-purple-500/5 to-purple-500/10 p-3 rounded-lg border border-purple-500/20">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Camera className="w-3 h-3 text-purple-600" />
                                <span className="text-xs font-semibold text-purple-700">End Frame - Image Prompt</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2"
                                onClick={() => copyFramePrompt(framePrompts.finalFrame, scriptIdx, sceneIdx, 'final')}
                              >
                                {copiedFramePrompts[finalFrameKey] ? (
                                  <Check className="w-3 h-3 text-green-600" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </Button>
                            </div>
                            <p className="text-xs text-foreground/80 leading-relaxed">
                              {framePrompts.finalFrame}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ScriptResults;