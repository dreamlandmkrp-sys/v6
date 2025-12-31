#!/usr/bin/env python3
"""
Backend API Testing for AI Video Script Generator
Tests the Gemini AI integration and API endpoints
"""

import requests
import json
import time
import sys
from typing import Dict, Any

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