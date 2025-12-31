import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';

export const ScriptForm = ({ onGenerate, isGenerating }) => {
  const [formData, setFormData] = useState({
    mode: 'birthday',
    primaryName: '',
    dateOfBirth: '',
    guestCharacter: '',
    visualStyle: 'semi-realistic',
    tone: 'fun',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.primaryName.trim()) {
      return;
    }
    onGenerate(formData);
  };

  const handleReset = () => {
    setFormData({
      mode: 'birthday',
      primaryName: '',
      dateOfBirth: '',
      guestCharacter: '',
      visualStyle: 'semi-realistic',
      tone: 'fun',
    });
  };

  return (
    <Card className="shadow-lg border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl">Create Script</CardTitle>
        <CardDescription>
          Fill in the details to generate creative video script ideas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Mode */}
          <div className="space-y-2">
            <Label htmlFor="mode" className="text-sm font-medium">
              Mode <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.mode}
              onValueChange={(value) => setFormData({ ...formData, mode: value })}
            >
              <SelectTrigger id="mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="birthday">Birthday</SelectItem>
                <SelectItem value="event">Event</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Primary Name */}
          <div className="space-y-2">
            <Label htmlFor="primaryName" className="text-sm font-medium">
              {formData.mode === 'birthday' ? "Person's Name" : 'Event Name'}{' '}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id="primaryName"
              placeholder={formData.mode === 'birthday' ? 'e.g., Sarah' : 'e.g., Company Anniversary'}
              value={formData.primaryName}
              onChange={(e) => setFormData({ ...formData, primaryName: e.target.value })}
              required
            />
          </div>

          {/* Date of Birth */}
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth" className="text-sm font-medium">
              Date of Birth
              <span className="text-xs text-muted-foreground ml-2">(Optional)</span>
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
            />
          </div>

          {/* Guest Character */}
          <div className="space-y-2">
            <Label htmlFor="guestCharacter" className="text-sm font-medium">
              Guest / External Character
              <span className="text-xs text-muted-foreground ml-2">(Optional)</span>
            </Label>
            <Input
              id="guestCharacter"
              placeholder="e.g., Tony Stark, Naruto, Cristiano Ronaldo"
              value={formData.guestCharacter}
              onChange={(e) => setFormData({ ...formData, guestCharacter: e.target.value })}
            />
          </div>

          {/* Visual Style */}
          <div className="space-y-2">
            <Label htmlFor="visualStyle" className="text-sm font-medium">
              Visual Style
            </Label>
            <Select
              value={formData.visualStyle}
              onValueChange={(value) => setFormData({ ...formData, visualStyle: value })}
            >
              <SelectTrigger id="visualStyle">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cartoon">Cartoon</SelectItem>
                <SelectItem value="semi-realistic">Semi-realistic</SelectItem>
                <SelectItem value="cinematic">Cinematic</SelectItem>
                <SelectItem value="anime">Anime</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tone */}
          <div className="space-y-2">
            <Label htmlFor="tone" className="text-sm font-medium">
              Tone
            </Label>
            <Select
              value={formData.tone}
              onValueChange={(value) => setFormData({ ...formData, tone: value })}
            >
              <SelectTrigger id="tone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fun">Fun</SelectItem>
                <SelectItem value="dramatic">Dramatic</SelectItem>
                <SelectItem value="wholesome">Wholesome</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="over-the-top">Over-the-top</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="submit"
              disabled={isGenerating || !formData.primaryName.trim()}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Scripts
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isGenerating}
              className="sm:w-auto"
            >
              Reset
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ScriptForm;