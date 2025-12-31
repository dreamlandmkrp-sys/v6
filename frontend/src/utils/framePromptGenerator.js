// Frame Prompt Generator for AI Image Generation (Keyframes)
// Generates detailed, static image prompts optimized for tools like Midjourney, Runway, Stable Diffusion
// Focus: STATIC KEYFRAME IMAGES, not video motion

const CAMERA_ANGLES = [
  'wide angle shot',
  'medium shot',
  'close-up',
  'over-the-shoulder',
  'bird\'s eye view',
  'low angle shot',
  'eye level shot'
];

const LIGHTING_STYLES = {
  fun: 'bright, vibrant lighting with warm color temperature',
  dramatic: 'dramatic chiaroscuro lighting with strong contrast and shadows',
  wholesome: 'soft, natural golden hour lighting with gentle shadows',
  professional: 'studio lighting, balanced and clean, even illumination',
  // Legacy fallback (kept for backward compatibility)
  'over-the-top': 'dynamic volumetric lighting with lens flares and dramatic highlights'
};

const COMPOSITION_STYLES = {
  'semi-realistic': 'balanced realistic composition with subtle stylization, painterly quality',
  cinematic: 'cinematic widescreen composition, rule of thirds, dramatic depth of field',
  // Legacy fallbacks (kept for backward compatibility)
  cartoon: 'stylized composition with bold outlines, exaggerated proportions, vibrant flat colors',
  anime: 'stylized composition with dramatic perspective, vibrant colors, expressive character design'
};

/**
 * Generate a detailed START FRAME prompt for AI image generation
 * This represents the BEGINNING state of the scene - a static keyframe
 * @param {Object} scene - Scene object with description and metadata
 * @param {string} visualStyle - Visual style (cartoon, cinematic, etc.)
 * @param {string} tone - Tone (fun, dramatic, etc.)
 * @returns {string} - Detailed AI-ready static image prompt
 */
export function generateStartFramePrompt(scene, visualStyle, tone) {
  const cameraAngle = getRandomElement(CAMERA_ANGLES);
  const lighting = LIGHTING_STYLES[tone] || LIGHTING_STYLES.fun;
  const composition = COMPOSITION_STYLES[visualStyle] || COMPOSITION_STYLES['semi-realistic'];
  
  // Extract the opening moment/action from scene description
  const openingMoment = extractOpeningMoment(scene.description);
  
  // Extract environment/setting details
  const setting = extractSetting(scene.description);
  
  const prompt = `START KEYFRAME IMAGE: ${cameraAngle} of ${openingMoment}${setting ? ', ' + setting : ''}. ${composition}. ${lighting}. Static frame capture, frozen moment. Professional ${visualStyle} style rendering. High quality, detailed, sharp focus. Frame composition: centered subject with environmental context showing the BEGINNING of the action. Color grading: ${getToneColorGrading(tone)}. Technical: 4K resolution, cinematic aspect ratio 16:9, static image, no motion blur.`;
  
  return prompt;
}

/**
 * Generate a detailed END FRAME prompt for AI image generation
 * This represents the ENDING state of the scene - a static keyframe that should connect to next scene
 * @param {Object} scene - Scene object with description and metadata
 * @param {string} visualStyle - Visual style
 * @param {string} tone - Tone
 * @returns {string} - Detailed AI-ready static image prompt
 */
export function generateFinalFramePrompt(scene, visualStyle, tone) {
  const cameraAngle = 'medium shot';
  const lighting = LIGHTING_STYLES[tone] || LIGHTING_STYLES.fun;
  const composition = COMPOSITION_STYLES[visualStyle] || COMPOSITION_STYLES['semi-realistic'];
  
  // Extract the conclusion/result from scene description
  const endingMoment = extractEndingMoment(scene.description);
  
  // Get emotional state from character actions
  const emotionalState = getEmotionalState(scene.character_actions || scene.description);
  
  // Extract environment/setting
  const setting = extractSetting(scene.description);
  
  const prompt = `END KEYFRAME IMAGE: ${cameraAngle} of ${endingMoment}${setting ? ', ' + setting : ''}. ${emotionalState}. ${composition}. ${lighting}. Static frame capture, frozen moment at the CONCLUSION of the scene. Professional ${visualStyle} style rendering. High quality, detailed, sharp focus. Frame composition: shows the completed action and emotional resolution. Color grading: ${getToneColorGrading(tone)}. Depth of field with environmental context. Technical: 4K resolution, cinematic aspect ratio 16:9, static image, ready to transition to next scene.`;
  
  return prompt;
}

/**
 * Extract opening moment from scene description
 * Focuses on the first action or state described
 */
function extractOpeningMoment(description) {
  // Split by periods and take the first significant sentence
  const sentences = description.split(/[.!?]/).filter(s => s.trim().length > 0);
  
  if (sentences.length > 0) {
    const firstSentence = sentences[0].trim();
    // Remove scene numbers or introductory phrases
    return firstSentence.replace(/^(Scene \d+:|The scene|We see|Opens with|Begins with|Starts with):?\s*/i, '').trim();
  }
  
  return description.substring(0, 150).trim();
}

/**
 * Extract ending moment from scene description
 * Focuses on the last action or resulting state
 */
function extractEndingMoment(description) {
  const sentences = description.split(/[.!?]/).filter(s => s.trim().length > 0);
  
  if (sentences.length > 1) {
    // Take the last meaningful sentence
    const lastSentence = sentences[sentences.length - 1].trim();
    return lastSentence || sentences[sentences.length - 2]?.trim() || description.substring(description.length - 150).trim();
  }
  
  return description.substring(description.length - 150).trim();
}

/**
 * Extract setting/environment from description
 */
function extractSetting(description) {
  // Look for common location/setting keywords
  const settingKeywords = [
    /in (a|an|the) ([\w\s]+)(room|house|park|street|beach|forest|cafe|office|garden|yard|space|city|building)/i,
    /at (a|an|the) ([\w\s]+)(location|place|venue|spot)/i,
    /(indoor|outdoor|inside|outside)/i
  ];
  
  for (const pattern of settingKeywords) {
    const match = description.match(pattern);
    if (match) {
      return match[0];
    }
  }
  
  return '';
}

/**
 * Get emotional state from character actions
 * Returns a description suitable for a static image
 */
function getEmotionalState(text) {
  const emotions = {
    'smile': 'joyful expression with genuine smile',
    'smiling': 'joyful expression with genuine smile',
    'surprised': 'shocked expression with wide eyes showing amazement',
    'celebrate': 'triumphant pose with celebratory expression',
    'celebrating': 'triumphant pose with celebratory expression',
    'excited': 'energetic expression showing enthusiasm',
    'wonder': 'awe-struck expression with fascination',
    'delight': 'delighted expression showing pure joy',
    'delighted': 'delighted expression showing pure joy',
    'cheer': 'cheering pose with raised arms and happy expression',
    'cheering': 'cheering pose with raised arms and happy expression',
    'dance': 'dynamic dancing pose mid-motion',
    'dancing': 'dynamic dancing pose mid-motion',
    'laugh': 'laughing heartily with joyful expression',
    'laughing': 'laughing heartily with joyful expression',
    'cry': 'emotional tears with moved expression',
    'crying': 'emotional tears with moved expression',
    'hug': 'warm embrace showing affection',
    'hugging': 'warm embrace showing affection',
    'clap': 'clapping hands with enthusiastic expression',
    'clapping': 'clapping hands with enthusiastic expression'
  };
  
  const lowerText = text.toLowerCase();
  
  for (const [keyword, emotion] of Object.entries(emotions)) {
    if (lowerText.includes(keyword)) {
      return emotion;
    }
  }
  
  return 'expressive character emotion showing engagement';
}

/**
 * Get color grading style based on tone
 */
function getToneColorGrading(tone) {
  const grading = {
    fun: 'vibrant saturated colors, warm highlights, playful palette',
    dramatic: 'desaturated with accent colors, teal and orange color scheme, high contrast',
    wholesome: 'warm pastel tones, soft highlights, comforting palette',
    professional: 'neutral balanced colors, corporate blue accents, clean palette',
    // Legacy fallback (kept for backward compatibility)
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
 * Returns both start and end keyframe prompts based on the scene's content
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
