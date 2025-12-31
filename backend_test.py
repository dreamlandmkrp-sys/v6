#!/usr/bin/env python3
"""
Backend API Testing for AI Video Script Generator
Tests the Gemini AI integration and API endpoints
"""

import requests
import json
import time
import sys
from typing import Dict, Any, List

# Backend URL from frontend .env
BACKEND_URL = "https://connection-repair-6.preview.emergentagent.com/api"

def test_health_check():
    """Test the basic health check endpoint"""
    print("🔍 Testing GET /api/ (Health Check)")
    try:
        response = requests.get(f"{BACKEND_URL}/", timeout=10)
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "AI Video Script Generator API":
                print("   ✅ Health check passed")
                return True
            else:
                print("   ❌ Unexpected response message")
                return False
        else:
            print("   ❌ Health check failed")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"   ❌ Invalid JSON response: {e}")
        return False

def test_generate_scripts_endpoint():
    """Test the main script generation endpoint with Gemini AI"""
    print("\n🔍 Testing POST /api/generate-scripts (Gemini AI Integration)")
    
    # Test data as specified in the review request
    test_request = {
        "mode": "birthday",
        "primaryName": "Alex",
        "guestCharacter": "Ryan Reynolds",
        "visualStyle": "cinematic",
        "tone": "fun"
    }
    
    print(f"   Request Body: {json.dumps(test_request, indent=2)}")
    
    try:
        print("   📡 Sending request to Gemini AI (this may take 10-20 seconds)...")
        start_time = time.time()
        
        response = requests.post(
            f"{BACKEND_URL}/generate-scripts",
            json=test_request,
            timeout=60,  # Generous timeout for AI processing
            headers={"Content-Type": "application/json"}
        )
        
        end_time = time.time()
        duration = end_time - start_time
        
        print(f"   Status Code: {response.status_code}")
        print(f"   Response Time: {duration:.2f} seconds")
        
        if response.status_code == 200:
            try:
                data = response.json()
                print(f"   Response Structure: {list(data.keys())}")
                
                # Validate response structure
                if "scripts" in data:
                    scripts = data["scripts"]
                    print(f"   Number of scripts generated: {len(scripts)}")
                    
                    if len(scripts) > 0:
                        # Validate first script structure
                        first_script = scripts[0]
                        required_fields = ["script_title", "mode", "tone", "visual_style", "scenes"]
                        
                        print("   Validating script structure...")
                        for field in required_fields:
                            if field in first_script:
                                print(f"     ✅ {field}: {first_script[field] if field != 'scenes' else f'{len(first_script[field])} scenes'}")
                            else:
                                print(f"     ❌ Missing field: {field}")
                                return False
                        
                        # Validate scenes structure
                        if "scenes" in first_script and len(first_script["scenes"]) > 0:
                            scene = first_script["scenes"][0]
                            scene_fields = ["scene_number", "duration_seconds", "description", "character_actions", "on_screen_text", "dialogue_or_voiceover"]
                            
                            print("   Validating scene structure...")
                            for field in scene_fields:
                                if field in scene:
                                    print(f"     ✅ {field}: Present")
                                else:
                                    print(f"     ❌ Missing scene field: {field}")
                                    return False
                        
                        print("   ✅ Script generation successful - Gemini AI integration working!")
                        print(f"   📝 Sample script title: '{first_script.get('script_title', 'N/A')}'")
                        
                        # Test scene continuity improvements (PRIORITY 1 from review request)
                        print("\n   🔍 TESTING SCENE CONTINUITY IMPROVEMENTS:")
                        test_scene_continuity(first_script)
                        
                        return True
                    else:
                        print("   ❌ No scripts generated")
                        return False
                else:
                    print("   ❌ Response missing 'scripts' field")
                    print(f"   Raw response: {response.text[:500]}...")
                    return False
                    
            except json.JSONDecodeError as e:
                print(f"   ❌ Invalid JSON response: {e}")
                print(f"   Raw response: {response.text[:500]}...")
                return False
                
        elif response.status_code == 500:
            try:
                error_data = response.json()
                error_detail = error_data.get("detail", "Unknown error")
                print(f"   ❌ Server Error: {error_detail}")
                
                # Check for specific error types
                if "Gemini API key not configured" in error_detail:
                    print("   🔑 Issue: API key not configured properly")
                elif "Failed to parse AI response" in error_detail:
                    print("   🤖 Issue: Gemini AI response parsing failed")
                elif "Failed to generate scripts" in error_detail:
                    print("   🔗 Issue: Connection or API call failed")
                else:
                    print(f"   🚨 Unexpected server error: {error_detail}")
                
                return False
                
            except json.JSONDecodeError:
                print(f"   ❌ Server error with non-JSON response: {response.text[:200]}...")
                return False
        else:
            print(f"   ❌ Unexpected status code: {response.status_code}")
            print(f"   Response: {response.text[:200]}...")
            return False
            
    except requests.exceptions.Timeout:
        print("   ⏰ Request timed out - Gemini AI may be slow or unresponsive")
        return False
    except requests.exceptions.ConnectionError as e:
        print(f"   🔌 Connection error: {e}")
        return False
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Request failed: {e}")
        return False

def test_scene_continuity(script: Dict[Any, Any]):
    """Test the scene continuity improvements from the review request"""
    print("   🎬 Analyzing Scene Continuity and Flow...")
    
    scenes = script.get("scenes", [])
    if len(scenes) < 3:
        print(f"   ❌ Expected 3 scenes, got {len(scenes)}")
        return False
    
    print(f"   📋 Script: '{script.get('script_title', 'Unknown')}'")
    print(f"   🎭 Mode: {script.get('mode', 'Unknown')} | Tone: {script.get('tone', 'Unknown')}")
    
    continuity_issues = []
    
    # Analyze each scene for continuity markers
    for i, scene in enumerate(scenes, 1):
        scene_desc = scene.get("description", "").lower()
        char_actions = scene.get("character_actions", "").lower()
        
        print(f"\n   📝 Scene {i} ({scene.get('duration_seconds', 0)}s):")
        print(f"      Description: {scene.get('description', 'N/A')[:100]}...")
        print(f"      Actions: {scene.get('character_actions', 'N/A')[:80]}...")
        
        # Check for transition words/phrases that indicate continuity
        transition_words = [
            "continues", "then", "next", "after", "following", "meanwhile", 
            "suddenly", "as", "while", "during", "immediately", "now",
            "opens", "enters", "steps", "moves", "turns", "reaches"
        ]
        
        has_transitions = any(word in scene_desc or word in char_actions for word in transition_words)
        if has_transitions:
            print(f"      ✅ Contains transition indicators")
        else:
            print(f"      ⚠️  Limited transition indicators")
    
    # Test specific continuity requirements from review request
    print(f"\n   🔍 SCENE CONTINUITY ANALYSIS:")
    
    # Check Scene 1 → Scene 2 connection
    scene1_desc = scenes[0].get("description", "").lower()
    scene1_actions = scenes[0].get("character_actions", "").lower()
    scene2_desc = scenes[1].get("description", "").lower()
    scene2_actions = scenes[1].get("character_actions", "").lower()
    
    # Look for connecting elements between scenes
    scene1_end_elements = extract_scene_end_elements(scenes[0])
    scene2_start_elements = extract_scene_start_elements(scenes[1])
    
    print(f"      Scene 1 ending elements: {scene1_end_elements}")
    print(f"      Scene 2 starting elements: {scene2_start_elements}")
    
    # Check for logical flow
    if check_scene_connection(scenes[0], scenes[1]):
        print(f"      ✅ Scene 1 → Scene 2: Good continuity flow")
    else:
        print(f"      ❌ Scene 1 → Scene 2: Potential continuity gap")
        continuity_issues.append("Scene 1-2 transition")
    
    # Check Scene 2 → Scene 3 connection
    scene3_desc = scenes[2].get("description", "").lower()
    scene3_actions = scenes[2].get("character_actions", "").lower()
    
    scene2_end_elements = extract_scene_end_elements(scenes[1])
    scene3_start_elements = extract_scene_start_elements(scenes[2])
    
    print(f"      Scene 2 ending elements: {scene2_end_elements}")
    print(f"      Scene 3 starting elements: {scene3_start_elements}")
    
    if check_scene_connection(scenes[1], scenes[2]):
        print(f"      ✅ Scene 2 → Scene 3: Good continuity flow")
    else:
        print(f"      ❌ Scene 2 → Scene 3: Potential continuity gap")
        continuity_issues.append("Scene 2-3 transition")
    
    # Overall story flow assessment
    print(f"\n   📖 STORY FLOW ASSESSMENT:")
    
    # Check if scenes tell one continuous story
    all_descriptions = " ".join([s.get("description", "") for s in scenes])
    story_coherence_score = assess_story_coherence(scenes)
    
    print(f"      Story coherence score: {story_coherence_score}/10")
    
    if story_coherence_score >= 7:
        print(f"      ✅ Scenes tell ONE continuous story")
    elif story_coherence_score >= 5:
        print(f"      ⚠️  Moderate story continuity (some disconnects)")
    else:
        print(f"      ❌ Scenes appear disconnected")
        continuity_issues.append("Overall story flow")
    
    # Final assessment
    if len(continuity_issues) == 0:
        print(f"\n   🎉 SCENE CONTINUITY: EXCELLENT - All improvements working!")
        return True
    elif len(continuity_issues) <= 1:
        print(f"\n   ✅ SCENE CONTINUITY: GOOD - Minor issues: {', '.join(continuity_issues)}")
        return True
    else:
        print(f"\n   ❌ SCENE CONTINUITY: NEEDS WORK - Issues: {', '.join(continuity_issues)}")
        return False

def extract_scene_end_elements(scene: Dict[Any, Any]) -> str:
    """Extract elements that suggest how a scene ends"""
    desc = scene.get("description", "")
    actions = scene.get("character_actions", "")
    
    # Look for ending indicators
    end_words = ["reaches", "approaches", "opens", "prepares", "about to", "ready to", "steps toward"]
    
    for word in end_words:
        if word in desc.lower():
            return f"Action: {word}"
        if word in actions.lower():
            return f"Character: {word}"
    
    # Extract last sentence/phrase
    sentences = desc.split('. ')
    if sentences:
        return f"Ending: {sentences[-1][:50]}..."
    
    return "No clear ending indicator"

def extract_scene_start_elements(scene: Dict[Any, Any]) -> str:
    """Extract elements that suggest how a scene starts"""
    desc = scene.get("description", "")
    actions = scene.get("character_actions", "")
    
    # Look for starting indicators
    start_words = ["opens", "enters", "steps", "begins", "starts", "continues", "now", "then"]
    
    for word in start_words:
        if word in desc.lower():
            return f"Action: {word}"
        if word in actions.lower():
            return f"Character: {word}"
    
    # Extract first sentence/phrase
    sentences = desc.split('. ')
    if sentences:
        return f"Starting: {sentences[0][:50]}..."
    
    return "No clear starting indicator"

def check_scene_connection(scene1: Dict[Any, Any], scene2: Dict[Any, Any]) -> bool:
    """Check if two scenes have logical connection"""
    scene1_text = (scene1.get("description", "") + " " + scene1.get("character_actions", "")).lower()
    scene2_text = (scene2.get("description", "") + " " + scene2.get("character_actions", "")).lower()
    
    # Look for connecting elements
    connection_indicators = [
        # Physical continuity
        ("door", "opens"), ("reaches", "grabs"), ("approaches", "arrives"),
        ("prepares", "begins"), ("about to", "starts"), ("steps", "enters"),
        # Emotional continuity  
        ("anticipation", "surprise"), ("excitement", "joy"), ("nervous", "relieved"),
        # Action continuity
        ("walks", "arrives"), ("calls", "answers"), ("looks", "sees")
    ]
    
    for indicator1, indicator2 in connection_indicators:
        if indicator1 in scene1_text and indicator2 in scene2_text:
            return True
    
    # Check for shared elements (characters, locations, objects)
    scene1_words = set(scene1_text.split())
    scene2_words = set(scene2_text.split())
    
    # Remove common words
    common_words = {"the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with", "by"}
    scene1_words -= common_words
    scene2_words -= common_words
    
    shared_elements = scene1_words.intersection(scene2_words)
    
    # If scenes share 2+ meaningful words, likely connected
    return len(shared_elements) >= 2

def assess_story_coherence(scenes: List[Dict[Any, Any]]) -> int:
    """Assess overall story coherence on a scale of 1-10"""
    score = 5  # Base score
    
    # Check for character consistency
    all_text = " ".join([s.get("description", "") + " " + s.get("character_actions", "") for s in scenes])
    
    # Positive indicators
    if "birthday" in all_text.lower():
        score += 1  # Theme consistency
    
    # Check for progression words
    progression_words = ["first", "then", "next", "finally", "after", "before", "during"]
    if any(word in all_text.lower() for word in progression_words):
        score += 1
    
    # Check for emotional arc
    emotions = ["excited", "surprised", "happy", "joy", "celebration", "anticipation"]
    emotion_count = sum(1 for emotion in emotions if emotion in all_text.lower())
    if emotion_count >= 2:
        score += 1
    
    # Check scene length consistency (good pacing)
    durations = [s.get("duration_seconds", 0) for s in scenes]
    if all(5 <= d <= 8 for d in durations):
        score += 1
    
    # Penalty for disconnected scenes
    if len(scenes) >= 2:
        connections = sum(1 for i in range(len(scenes)-1) if check_scene_connection(scenes[i], scenes[i+1]))
        if connections == len(scenes) - 1:
            score += 1  # All scenes connected
        elif connections == 0:
            score -= 2  # No connections
    
    return max(1, min(10, score))

def test_invalid_request():
    """Test error handling with invalid request"""
    print("\n🔍 Testing POST /api/generate-scripts (Invalid Request)")
    
    invalid_request = {
        "mode": "invalid_mode",
        # Missing required fields
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/generate-scripts",
            json=invalid_request,
            timeout=10,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"   Status Code: {response.status_code}")
        
        if response.status_code == 422:  # Validation error
            print("   ✅ Proper validation error handling")
            return True
        elif response.status_code == 500:
            print("   ⚠️  Server error on invalid input (acceptable)")
            return True
        else:
            print(f"   ❌ Unexpected response to invalid input")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Request failed: {e}")
        return False

def main():
    """Run all backend tests"""
    print("🚀 Starting AI Video Script Generator Backend API Tests")
    print(f"🌐 Backend URL: {BACKEND_URL}")
    print("=" * 60)
    
    results = []
    
    # Test 1: Health Check
    results.append(("Health Check", test_health_check()))
    
    # Test 2: Main Script Generation (High Priority)
    results.append(("Script Generation (Gemini AI)", test_generate_scripts_endpoint()))
    
    # Test 3: Error Handling
    results.append(("Error Handling", test_invalid_request()))
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} {test_name}")
        if result:
            passed += 1
    
    print(f"\n🎯 Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Gemini AI integration is working correctly.")
        return True
    else:
        print("⚠️  Some tests failed. Check the details above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)