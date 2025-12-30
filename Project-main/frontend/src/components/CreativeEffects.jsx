import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Trash2, Sparkles, Flame, Zap, Eye, Mountain, Cloud } from 'lucide-react';
import { toast } from 'sonner';

const CREATIVE_EFFECTS = {
  'high-impact': {
    category: 'High-Impact / Aggressive Energy',
    icon: Flame,
    color: 'text-red-500',
    effects: [
      {
        id: 'explosions',
        name: 'Explosions',
        description: 'Dramatic explosion effects with debris and shockwaves',
        useCases: ['Fun', 'Absurd', 'High-energy wishes'],
        intensity: 'Very High'
      },
      {
        id: 'fire-lava',
        name: 'Fire / Lava Transformations',
        description: 'Character or environment transforms with fire and lava effects',
        useCases: ['Power moments', 'Dramatic reveals'],
        intensity: 'High'
      },
      {
        id: 'flame-transitions',
        name: 'Flame-based Transitions',
        description: 'Scene transitions using flame wipes and fire effects',
        useCases: ['Scene changes', 'High energy flow'],
        intensity: 'Medium'
      },
      {
        id: 'beast-transform',
        name: 'Beast / Gorilla Transformations',
        description: 'Character transforms into powerful beast form',
        useCases: ['Power-up moments', 'Intense sequences'],
        intensity: 'Very High'
      }
    ]
  },
  'elemental': {
    category: 'Elemental / Transformational',
    icon: Mountain,
    color: 'text-green-500',
    effects: [
      {
        id: 'earth-wave',
        name: 'Earth Wave',
        description: 'Ground ripples and earth waves radiating from character',
        useCases: ['Growth', 'Milestones', 'Foundation moments'],
        intensity: 'Medium'
      },
      {
        id: 'cotton-cloud',
        name: 'Cotton Cloud',
        description: 'Soft, dreamy cloud transitions and transformations',
        useCases: ['Evolution themes', 'Gentle transitions', 'Dream sequences'],
        intensity: 'Low'
      }
    ]
  },
  'cinematic': {
    category: 'Cinematic / Meta / Self-Aware',
    icon: Eye,
    color: 'text-blue-500',
    effects: [
      {
        id: 'neo-noir-zoom',
        name: 'Neo-Noir Eye Zoom',
        description: 'Extreme zoom into character\'s eye with noir aesthetics',
        useCases: ['Creative teams', 'Stylish delivery', 'Dramatic moments'],
        intensity: 'Medium'
      },
      {
        id: 'cameraman-enter',
        name: 'Cameraman Entering Frame',
        description: 'Meta moment where camera operator becomes visible',
        useCases: ['AI awareness', 'Breaking fourth wall', 'Creative showcase'],
        intensity: 'Low'
      },
      {
        id: 'flying-camera',
        name: 'Flying Camera POV',
        description: 'Dynamic first-person camera flying through scene',
        useCases: ['Action sequences', 'Spatial storytelling'],
        intensity: 'High'
      }
    ]
  },
  'scale-shock': {
    category: 'Scale & Shock (Enders)',
    icon: Zap,
    color: 'text-purple-500',
    effects: [
      {
        id: 'giant-hand',
        name: 'Giant Hand Grabbing Subject',
        description: 'Massive hand reaches down and grabs the character - ultimate finisher',
        useCases: ['Video ending', 'Shock moment', 'Final punctuation'],
        intensity: 'Very High',
        note: 'Use sparingly as final moment'
      }
    ]
  },
  'duplication': {
    category: 'Duplication / Chaos',
    icon: Sparkles,
    color: 'text-yellow-500',
    effects: [
      {
        id: 'clone-explosion',
        name: 'Clone Explosion',
        description: 'Character multiplies into dozens of clones explosively',
        useCases: ['Speed demonstration', 'Absurd power', 'Fun exaggeration'],
        intensity: 'Very High',
        note: 'Needs restraint - can be overwhelming'
      }
    ]
  }
};

export default function CreativeEffects() {
  const [isVisible, setIsVisible] = useState(true);
  const [enabledEffects, setEnabledEffects] = useState({});

  const toggleEffect = (effectId) => {
    setEnabledEffects(prev => ({
      ...prev,
      [effectId]: !prev[effectId]
    }));
  };

  const enableAll = () => {
    const allEnabled = {};
    Object.values(CREATIVE_EFFECTS).forEach(category => {
      category.effects.forEach(effect => {
        allEnabled[effect.id] = true;
      });
    });
    setEnabledEffects(allEnabled);
    toast.success('All effects enabled');
  };

  const disableAll = () => {
    setEnabledEffects({});
    toast.success('All effects disabled');
  };

  const deleteEffectsSection = () => {
    setIsVisible(false);
    setEnabledEffects({});
    toast.success('Creative effects section removed');
  };

  const restoreEffectsSection = () => {
    setIsVisible(true);
    toast.success('Creative effects section restored');
  };

  if (!isVisible) {
    return (
      <div className="flex items-center justify-center p-6 border-2 border-dashed border-border rounded-lg">
        <Button 
          onClick={restoreEffectsSection}
          variant="outline"
          className="gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Restore Creative Effects Section
        </Button>
      </div>
    );
  }

  const enabledCount = Object.values(enabledEffects).filter(Boolean).length;
  const totalCount = Object.values(CREATIVE_EFFECTS).reduce(
    (sum, category) => sum + category.effects.length, 
    0
  );

  return (
    <Card className="shadow-lg border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Creative Effects Library
            </CardTitle>
            <CardDescription className="mt-2">
              High-impact, wild, AI-powered cinematic moments. Toggle effects you want to apply to your videos.
            </CardDescription>
            <div className="flex gap-2 mt-3">
              <Badge variant="outline" className="bg-primary/10 text-primary">
                {enabledCount} / {totalCount} Enabled
              </Badge>
              <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600">
                Crazy but Intentional
              </Badge>
            </div>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={deleteEffectsSection}
            className="shrink-0 gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete Section
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button 
            onClick={enableAll} 
            variant="outline" 
            size="sm"
            className="flex-1"
          >
            Enable All
          </Button>
          <Button 
            onClick={disableAll} 
            variant="outline" 
            size="sm"
            className="flex-1"
          >
            Disable All
          </Button>
        </div>

        <Separator />

        {/* Effects Categories */}
        {Object.entries(CREATIVE_EFFECTS).map(([key, category]) => {
          const Icon = category.icon;
          
          return (
            <div key={key} className="space-y-4">
              <div className="flex items-center gap-2">
                <Icon className={`w-5 h-5 ${category.color}`} />
                <h3 className="font-semibold text-lg">{category.category}</h3>
              </div>
              
              <div className="grid gap-3 pl-7">
                {category.effects.map((effect) => (
                  <Card 
                    key={effect.id} 
                    className={`transition-all ${
                      enabledEffects[effect.id] 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{effect.name}</h4>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                effect.intensity === 'Very High' 
                                  ? 'bg-red-500/10 text-red-600 border-red-200'
                                  : effect.intensity === 'High'
                                  ? 'bg-orange-500/10 text-orange-600 border-orange-200'
                                  : effect.intensity === 'Medium'
                                  ? 'bg-yellow-500/10 text-yellow-600 border-yellow-200'
                                  : 'bg-green-500/10 text-green-600 border-green-200'
                              }`}
                            >
                              {effect.intensity}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-muted-foreground">
                            {effect.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-1">
                            {effect.useCases.map((useCase, idx) => (
                              <Badge 
                                key={idx} 
                                variant="secondary" 
                                className="text-xs"
                              >
                                {useCase}
                              </Badge>
                            ))}
                          </div>
                          
                          {effect.note && (
                            <p className="text-xs text-amber-600 italic">
                              ⚠️ {effect.note}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Switch
                            id={effect.id}
                            checked={enabledEffects[effect.id] || false}
                            onCheckedChange={() => toggleEffect(effect.id)}
                          />
                          <Label htmlFor={effect.id} className="sr-only">
                            Toggle {effect.name}
                          </Label>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}

        <Separator />

        {/* Info Section */}
        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <h4 className="font-medium text-sm">💡 Usage Guidelines</h4>
          <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
            <li>These effects are high-impact and should be used intentionally</li>
            <li>Scale & Shock effects work best as final moments</li>
            <li>Duplication effects need restraint to avoid overwhelming viewers</li>
            <li>Combine effects with your script scenes for maximum impact</li>
            <li>Toggle off effects you don't want for cleaner, simpler videos</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
