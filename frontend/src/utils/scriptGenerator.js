// ⚠️ DEPRECATED: This file contains mock/static templates that are NO LONGER USED
// The application now uses real AI (Gemini 2.5) via the backend API
// See: /app/frontend/src/utils/api.js and /app/backend/server.py
//
// This file is kept for reference only. All script generation now happens
// through the POST /api/generate-scripts endpoint using real AI.

// Mock AI script generation logic
// In production, this would call an actual AI API

const SCENE_TEMPLATES = {
  birthday: [
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 6,
          description: "${name} walks into a surprise party scene with colorful balloons and confetti.",
          character_actions: "${name} looks surprised and delighted, hands covering mouth",
          on_screen_text: "Happy Birthday ${name}!",
          dialogue_or_voiceover: "Surprise! Today is all about you!"
        },
        {
          scene_number: 2,
          duration_seconds: 7,
          description: "${guest} appears with a giant birthday cake, candles lit and sparkling.",
          character_actions: "${guest} carries the cake with enthusiasm, ${name} smiles widely",
          on_screen_text: "",
          dialogue_or_voiceover: "${guest}: I brought something special for the birthday star!"
        },
        {
          scene_number: 3,
          duration_seconds: 5,
          description: "Everyone celebrates as ${name} blows out the candles, magical sparkles fill the air.",
          character_actions: "${name} makes a wish and blows candles, friends cheer",
          on_screen_text: "Make a wish! ✨",
          dialogue_or_voiceover: "Happy birthday to you!"
        }
      ]
    },
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 8,
          description: "A mysterious time portal opens, and ${guest} steps through into ${name}'s office.",
          character_actions: "${guest} emerges dramatically from swirling portal effects",
          on_screen_text: "A Special Guest Arrives!",
          dialogue_or_voiceover: "${guest}: I traveled across dimensions to wish you a happy birthday!"
        },
        {
          scene_number: 2,
          duration_seconds: 7,
          description: "${guest} presents ${name} with a glowing gift box that radiates magical energy.",
          character_actions: "${name} receives the gift, eyes wide with wonder",
          on_screen_text: "",
          dialogue_or_voiceover: "This gift is as special as you are, ${name}!"
        },
        {
          scene_number: 3,
          duration_seconds: 6,
          description: "The gift opens to reveal floating holograms showing ${name}'s greatest moments this year.",
          character_actions: "${name} and ${guest} watch the holographic memories together",
          on_screen_text: "Celebrating You! 🎉",
          dialogue_or_voiceover: "Here's to another amazing year ahead!"
        }
      ]
    },
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 7,
          description: "${name} receives a mysterious invitation that transforms into a golden ticket.",
          character_actions: "${name} reads the invitation, it glows and levitates",
          on_screen_text: "You're Invited to Your Own Party!",
          dialogue_or_voiceover: "The adventure begins now!"
        },
        {
          scene_number: 2,
          duration_seconds: 8,
          description: "${name} enters a fantastical party venue with floating presents and dancing lights. ${guest} is already there celebrating.",
          character_actions: "${name} gasps in amazement, ${guest} waves excitedly",
          on_screen_text: "",
          dialogue_or_voiceover: "${guest}: Welcome to the party of the century!"
        },
        {
          scene_number: 3,
          duration_seconds: 6,
          description: "A spectacular finale with fireworks, confetti cannons, and everyone dancing.",
          character_actions: "${name} dances with ${guest} and friends, pure joy",
          on_screen_text: "Happy Birthday ${name}! 🎊",
          dialogue_or_voiceover: "May all your wishes come true!"
        }
      ]
    }
  ],
  event: [
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 7,
          description: "Epic reveal of ${name} with dramatic lighting and stage effects.",
          character_actions: "Curtains part, spotlights focus on the ${name} logo",
          on_screen_text: "Welcome to ${name}",
          dialogue_or_voiceover: "Today marks a milestone in our journey!"
        },
        {
          scene_number: 2,
          duration_seconds: 8,
          description: "${guest} appears as the special guest speaker, crowd erupts in applause.",
          character_actions: "${guest} walks on stage confidently, waves to audience",
          on_screen_text: "Special Guest: ${guest}",
          dialogue_or_voiceover: "${guest}: I'm honored to be part of this incredible ${name}!"
        },
        {
          scene_number: 3,
          duration_seconds: 6,
          description: "Celebration montage with confetti, team high-fives, and triumphant music.",
          character_actions: "Team members celebrate together, ${guest} joins the celebration",
          on_screen_text: "Together We Achieve! 🚀",
          dialogue_or_voiceover: "Here's to the future!"
        }
      ]
    },
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 6,
          description: "Cinematic countdown sequence leading up to the ${name} announcement.",
          character_actions: "Digital numbers counting down in holographic display",
          on_screen_text: "3... 2... 1...",
          dialogue_or_voiceover: "The moment we've all been waiting for!"
        },
        {
          scene_number: 2,
          duration_seconds: 8,
          description: "${name} launch with explosive visuals. ${guest} presents the key message.",
          character_actions: "${guest} gestures dramatically, presenting the vision",
          on_screen_text: "${name} - A New Beginning",
          dialogue_or_voiceover: "${guest}: This is just the beginning of something extraordinary!"
        },
        {
          scene_number: 3,
          duration_seconds: 7,
          description: "Team unity moment with everyone raising their hands in celebration.",
          character_actions: "Entire team joins ${guest} on stage, unified gesture",
          on_screen_text: "Together We Rise! 💪",
          dialogue_or_voiceover: "United in purpose, unstoppable in action!"
        }
      ]
    },
    {
      scenes: [
        {
          scene_number: 1,
          duration_seconds: 7,
          description: "Opening with a grand entrance, red carpet style for ${name}.",
          character_actions: "Camera flashes, VIP entrance atmosphere",
          on_screen_text: "${name} - Grand Opening",
          dialogue_or_voiceover: "Roll out the red carpet!"
        },
        {
          scene_number: 2,
          duration_seconds: 8,
          description: "${guest} cuts the ceremonial ribbon, symbolizing the official start of ${name}.",
          character_actions: "${guest} holds giant scissors, ribbon cutting moment",
          on_screen_text: "",
          dialogue_or_voiceover: "${guest}: It's my pleasure to officially declare ${name} open!"
        },
        {
          scene_number: 3,
          duration_seconds: 6,
          description: "Spectacular celebration with champagne toast and fireworks in the sky.",
          character_actions: "Everyone raises glasses, ${guest} leads the toast",
          on_screen_text: "Cheers to Success! 🥂",
          dialogue_or_voiceover: "To ${name} and all who made this possible!"
        }
      ]
    }
  ]
};

const VISUAL_STYLES = {
  cartoon: 'Bright colors, exaggerated expressions, playful animation',
  'semi-realistic': 'Balanced realism with stylized elements, natural lighting',
  cinematic: 'Dramatic lighting, film-quality effects, epic camera angles',
  anime: 'Japanese anime style, expressive eyes, dynamic action lines'
};

const TONE_MODIFIERS = {
  fun: ['playful', 'cheerful', 'energetic', 'lighthearted'],
  dramatic: ['epic', 'powerful', 'intense', 'emotional'],
  wholesome: ['heartwarming', 'genuine', 'touching', 'sincere'],
  professional: ['polished', 'sophisticated', 'corporate', 'refined'],
  'over-the-top': ['explosive', 'spectacular', 'extravagant', 'wild']
};

function replaceVariables(text, name, guest) {
  return text
    .replace(/\$\{name\}/g, name)
    .replace(/\$\{guest\}/g, guest || 'a special guest');
}

function generateTitle(mode, name, tone) {
  const titles = {
    birthday: [
      `${name}'s Epic Birthday Surprise`,
      `The Birthday Adventure of ${name}`,
      `${name}'s Special Day Celebration`,
      `A Birthday Tale for ${name}`
    ],
    event: [
      `${name}: The Grand Reveal`,
      `${name} - A New Chapter Begins`,
      `Celebrating ${name}`,
      `${name}: The Launch Event`
    ]
  };
  
  const titleList = titles[mode] || titles.birthday;
  return titleList[Math.floor(Math.random() * titleList.length)];
}

export function generateScriptIdeas(formData) {
  const { mode, primaryName, guestCharacter, visualStyle, tone } = formData;
  
  // Get templates for the mode
  const templates = SCENE_TEMPLATES[mode] || SCENE_TEMPLATES.birthday;
  
  // Generate 2-3 random scripts
  const numScripts = Math.floor(Math.random() * 2) + 2; // 2 or 3
  const scripts = [];
  
  // Shuffle templates and pick unique ones
  const shuffled = [...templates].sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < Math.min(numScripts, shuffled.length); i++) {
    const template = shuffled[i];
    
    const script = {
      script_title: generateTitle(mode, primaryName, tone),
      mode: mode.charAt(0).toUpperCase() + mode.slice(1),
      tone: tone.charAt(0).toUpperCase() + tone.slice(1),
      visual_style: visualStyle.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      scenes: template.scenes.map(scene => ({
        ...scene,
        description: replaceVariables(scene.description, primaryName, guestCharacter),
        character_actions: replaceVariables(scene.character_actions, primaryName, guestCharacter),
        on_screen_text: replaceVariables(scene.on_screen_text, primaryName, guestCharacter),
        dialogue_or_voiceover: replaceVariables(scene.dialogue_or_voiceover, primaryName, guestCharacter)
      }))
    };
    
    scripts.push(script);
  }
  
  return scripts;
}