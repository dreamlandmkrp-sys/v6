// Frame Prompt Generator for AI Video/Image Generation
// Generates detailed, AI-ready prompts optimized for tools like Midjourney, Runway, Stable Diffusion

const CAMERA_ANGLES = [
  'wide angle shot',
  'medium shot',
  'close-up',
  'extreme close-up',
  'over-the-shoulder',
  'bird\'s eye view',
  'low angle',
  'Dutch angle',
  'tracking shot'
];

const LIGHTING_STYLES = {
  fun: 'bright, vibrant lighting with warm color temperature',
  dramatic: 'dramatic chiaroscuro lighting with strong contrast',
  wholesome: 'soft, natural golden hour lighting',
  professional: 'studio lighting, balanced and clean',
  'over-the-top': 'dynamic volumetric lighting with lens flares and god rays'
};

const COMPOSITION_STYLES = {
  cartoon: 'stylized cartoon composition with bold outlines, exaggerated proportions',
  'semi-realistic': 'balanced realistic composition with subtle stylization',
  cinematic: 'cinematic widescreen composition, rule of thirds, depth of field',
  anime: 'anime composition with dramatic perspective, speed lines, vibrant colors'
};

/**
 * Generate a detailed start frame prompt for AI video generation
 * @param {Object} scene - Scene object with description and metadata
 * @param {string} visualStyle - Visual style (cartoon, cinematic, etc.)
 * @param {string} tone - Tone (fun, dramatic, etc.)
 * @returns {string} - Detailed AI-ready prompt
 */
export function generateStartFramePrompt(scene, visualStyle, tone) {
  const cameraAngle = getRandomElement(CAMERA_ANGLES);
  const lighting = LIGHTING_STYLES[tone] || LIGHTING_STYLES.fun;
  const composition = COMPOSITION_STYLES[visualStyle] || COMPOSITION_STYLES.cartoon;
  
  // Extract the main subject/action from scene description
  const mainAction = extractMainAction(scene.description, true);
  
  const prompt = `Opening shot: ${cameraAngle}, ${mainAction}. ${composition}. ${lighting}. Professional ${visualStyle} style rendering. High quality, detailed, sharp focus. Camera movement: slow zoom in. Frame composition: centered subject with environmental context. Color grading: ${getToneColorGrading(tone)}. Technical: 4K resolution, cinematic aspect ratio 16:9.`;
  
  return prompt;
}

/**
 * Generate a detailed final frame prompt for AI video generation
 * @param {Object} scene - Scene object with description and metadata
 * @param {string} visualStyle - Visual style
 * @param {string} tone - Tone
 * @returns {string} - Detailed AI-ready prompt
 */
export function generateFinalFramePrompt(scene, visualStyle, tone) {
  const cameraAngle = 'medium shot';
  const lighting = LIGHTING_STYLES[tone] || LIGHTING_STYLES.fun;
  const composition = COMPOSITION_STYLES[visualStyle] || COMPOSITION_STYLES.cartoon;
  
  // Extract the conclusion/result from scene description
  const finalAction = extractMainAction(scene.description, false);
  
  const emotionalState = getEmotionalState(scene.character_actions || scene.description);
  
  const prompt = `Closing shot: ${cameraAngle}, ${finalAction}. ${emotionalState}. ${composition}. ${lighting}. Professional ${visualStyle} style rendering. High quality, detailed, sharp focus. Camera movement: subtle pull back. Frame composition: hero pose, emotional resonance. Color grading: ${getToneColorGrading(tone)}. Depth of field with bokeh background. Technical: 4K resolution, cinematic aspect ratio 16:9, enhanced contrast.`;
  
  return prompt;
}

/**
 * Extract main action from description
 */
function extractMainAction(description, isStart) {
  // Simple extraction - in production, this could use NLP
  const sentences = description.split('.');
  
  if (isStart && sentences.length > 0) {
    return sentences[0].trim();
  } else if (sentences.length > 1) {
    return sentences[sentences.length - 2].trim() || sentences[sentences.length - 1].trim();
  }
  
  return description.trim();
}

/**
 * Get emotional state from character actions
 */
function getEmotionalState(text) {
  const emotions = {
    'smile': 'joyful expression, genuine happiness',
    'surprised': 'shocked expression, wide eyes, amazement',
    'celebrate': 'triumphant pose, celebratory energy',
    'excited': 'energetic demeanor, enthusiasm visible',
    'wonder': 'awe-struck expression, fascination',
    'delight': 'delighted expression, pure joy',
    'cheer': 'cheering pose, arms raised in celebration',
    'dance': 'dynamic dancing motion, rhythmic movement'
  };
  
  const lowerText = text.toLowerCase();
  
  for (const [keyword, emotion] of Object.entries(emotions)) {
    if (lowerText.includes(keyword)) {
      return emotion;
    }
  }
  
  return 'expressive character emotion, engaging presence';
}

/**
 * Get color grading style based on tone
 */
function getToneColorGrading(tone) {
  const grading = {
    fun: 'vibrant saturated colors, warm highlights, playful palette',
    dramatic: 'desaturated with accent colors, teal and orange, high contrast',
    wholesome: 'warm pastel tones, soft highlights, comforting palette',
    professional: 'neutral balanced colors, corporate blue accents',
    'over-the-top': 'hyper-saturated colors, neon accents, explosive color palette'
  };
  
  return grading[tone] || grading.fun;
}

/**
 * Get random element from array
 */
function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Generate frame prompts for entire scene
 * @param {Object} scene - Scene object
 * @param {string} visualStyle - Visual style
 * @param {string} tone - Tone
 * @returns {Object} - Object with startFrame and finalFrame prompts
 */
export function generateSceneFramePrompts(scene, visualStyle, tone) {
  return {
    startFrame: generateStartFramePrompt(scene, visualStyle, tone),
    finalFrame: generateFinalFramePrompt(scene, visualStyle, tone)
  };
}
