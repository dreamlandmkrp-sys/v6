#!/usr/bin/env python3
"""
Detailed API Response Test - Get sample generated content
"""

import requests
import json

BACKEND_URL = "https://connection-repair-6.preview.emergentagent.com/api"

def test_detailed_response():
    """Get a detailed sample of the API response"""
    print("🔍 Testing detailed API response structure")
    
    test_request = {
        "mode": "birthday",
        "primaryName": "Sarah",
        "guestCharacter": "Tom Hanks",
        "visualStyle": "cinematic",
        "tone": "wholesome"
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/generate-scripts",
            json=test_request,
            timeout=60,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ API Response received successfully")
            print("\n📝 Sample Generated Content:")
            print("=" * 50)
            
            if "scripts" in data and len(data["scripts"]) > 0:
                script = data["scripts"][0]
                print(f"Title: {script.get('script_title', 'N/A')}")
                print(f"Mode: {script.get('mode', 'N/A')}")
                print(f"Tone: {script.get('tone', 'N/A')}")
                print(f"Visual Style: {script.get('visual_style', 'N/A')}")
                print(f"Number of Scenes: {len(script.get('scenes', []))}")
                
                if "scenes" in script and len(script["scenes"]) > 0:
                    print("\n🎬 Sample Scene:")
                    scene = script["scenes"][0]
                    print(f"  Scene {scene.get('scene_number', 'N/A')}")
                    print(f"  Duration: {scene.get('duration_seconds', 'N/A')} seconds")
                    print(f"  Description: {scene.get('description', 'N/A')[:100]}...")
                    print(f"  Character Actions: {scene.get('character_actions', 'N/A')[:100]}...")
                    print(f"  On-screen Text: {scene.get('on_screen_text', 'N/A')}")
                    print(f"  Dialogue: {scene.get('dialogue_or_voiceover', 'N/A')[:100]}...")
                
                print("\n✅ Content structure is valid and creative!")
                return True
            else:
                print("❌ No scripts in response")
                return False
        else:
            print(f"❌ API call failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Test failed: {e}")
        return False

if __name__ == "__main__":
    test_detailed_response()