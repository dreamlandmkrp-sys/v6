from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import json
from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ScriptScene(BaseModel):
    scene_number: int
    duration_seconds: int
    description: str
    character_actions: str
    on_screen_text: str
    dialogue_or_voiceover: str

class ScriptIdea(BaseModel):
    script_title: str
    mode: str
    tone: str
    visual_style: str
    scenes: List[ScriptScene]

class ScriptGenerationRequest(BaseModel):
    mode: str  # 'birthday' or 'event'
    primaryName: str
    guestCharacter: Optional[str] = ""
    visualStyle: str  # 'cartoon', 'semi-realistic', 'cinematic', 'anime'
    tone: str  # 'fun', 'dramatic', 'wholesome', 'professional', 'over-the-top'

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "AI Video Script Generator API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/generate-scripts")
async def generate_scripts(request: ScriptGenerationRequest):
    """
    Generate creative video scripts using Gemini AI
    """
    try:
        # Get Gemini API key from environment
        gemini_api_key = os.environ.get('GEMINI_API_KEY')
        if not gemini_api_key:
            raise HTTPException(status_code=500, detail="Gemini API key not configured")
        
        # Initialize Gemini chat
        chat = LlmChat(
            api_key=gemini_api_key,
            session_id=f"script-gen-{uuid.uuid4()}",
            system_message="""You are a creative video script writer specializing in short-form video content.
You create engaging, dynamic scripts for AI-generated videos.
Always respond with valid JSON format containing script ideas."""
        ).with_model("gemini", "gemini-2.5-flash")
        
        # Create the prompt for script generation
        prompt = f"""Generate 2-3 unique and creative video script ideas for the following requirements:

Mode: {request.mode.upper()}
Primary Character/Subject: {request.primaryName}
Guest Character: {request.guestCharacter if request.guestCharacter else 'Optional special guest'}
Visual Style: {request.visualStyle}
Tone: {request.tone}

Each script should have:
- A creative title
- Exactly 3 scenes that flow seamlessly into each other
- Each scene should be 5-8 seconds long
- Rich descriptions suitable for AI video generation
- Character actions and emotions
- On-screen text where appropriate
- Dialogue or voiceover

CRITICAL SCENE CONTINUITY REQUIREMENTS:
1. The scenes MUST be part of ONE CONTINUOUS STORY - not disconnected events
2. Each scene should naturally flow into the next scene with smooth transitions
3. The ENDING of Scene 1 should logically connect to the BEGINNING of Scene 2
4. The ENDING of Scene 2 should logically connect to the BEGINNING of Scene 3
5. Maintain consistent environment, character positioning, and context throughout all 3 scenes
6. Think of it as a continuous 15-20 second video cut into 3 parts, not 3 separate videos
7. Each scene description should include BOTH:
   - How the scene begins (continuing from previous scene)
   - How the scene ends (setting up the next scene)

EXAMPLE OF GOOD CONTINUITY:
Scene 1 END: "Sarah reaches for the door handle with anticipation"
Scene 2 START: "Sarah opens the door and steps inside the decorated room"
Scene 2 END: "Friends jump out from behind furniture, arms raised"
Scene 3 START: "Sarah's shocked expression transforms into a huge smile as she sees everyone"

IMPORTANT: Return ONLY valid JSON in this exact format:
{{
  "scripts": [
    {{
      "script_title": "Title of the script",
      "mode": "{request.mode.capitalize()}",
      "tone": "{request.tone.capitalize()}",
      "visual_style": "{request.visualStyle.replace('-', ' ').title()}",
      "scenes": [
        {{
          "scene_number": 1,
          "duration_seconds": 6,
          "description": "Detailed scene description that shows how it STARTS and how it ENDS (to connect to scene 2)",
          "character_actions": "What the characters do throughout the scene",
          "on_screen_text": "Text to display",
          "dialogue_or_voiceover": "Spoken dialogue"
        }}
      ]
    }}
  ]
}}

Make the scripts creative, engaging, and suitable for a {request.tone} {request.visualStyle} style video with SEAMLESS SCENE TRANSITIONS."""

        # Send message to Gemini
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        # Parse the response
        try:
            # Try to extract JSON from the response
            response_text = response.strip()
            
            # Remove markdown code blocks if present
            if response_text.startswith('```json'):
                response_text = response_text[7:]
            if response_text.startswith('```'):
                response_text = response_text[3:]
            if response_text.endswith('```'):
                response_text = response_text[:-3]
            
            response_text = response_text.strip()
            
            # Parse JSON
            parsed_response = json.loads(response_text)
            
            # Extract scripts array
            scripts = parsed_response.get('scripts', [])
            
            if not scripts:
                raise ValueError("No scripts generated")
            
            return {"scripts": scripts}
            
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse Gemini response as JSON: {e}")
            logger.error(f"Response was: {response}")
            raise HTTPException(
                status_code=500,
                detail="Failed to parse AI response. Please try again."
            )
        
    except Exception as e:
        logger.error(f"Error generating scripts: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate scripts: {str(e)}"
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()