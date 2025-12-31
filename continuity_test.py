#!/usr/bin/env python3
"""
Additional Scene Continuity Test for AI Video Script Generator
Tests multiple scenarios to verify scene continuity improvements
"""

import requests
import json
import time

BACKEND_URL = "https://connection-repair-6.preview.emergentagent.com/api"

def test_continuity_scenario(test_name, request_data):
    """Test scene continuity for a specific scenario"""
    print(f"\n🎬 Testing Scene Continuity: {test_name}")
    print(f"   Request: {json.dumps(request_data, indent=2)}")
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/generate-scripts",
            json=request_data,
            timeout=60,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            data = response.json()
            scripts = data.get("scripts", [])
            
            if scripts:
                script = scripts[0]
                scenes = script.get("scenes", [])
                
                print(f"   📋 Generated: '{script.get('script_title', 'Unknown')}'")
                
                # Analyze scene transitions
                continuity_score = 0
                total_checks = 0
                
                for i in range(len(scenes) - 1):
                    scene1 = scenes[i]
                    scene2 = scenes[i + 1]
                    
                    scene1_desc = scene1.get("description", "").lower()
                    scene2_desc = scene2.get("description", "").lower()
                    
                    print(f"\n   Scene {i+1} → Scene {i+2} Transition:")
                    print(f"     Scene {i+1} end: ...{scene1_desc[-60:]}")
                    print(f"     Scene {i+2} start: {scene2_desc[:60]}...")
                    
                    # Check for continuity indicators
                    continuity_words = [
                        "continuing", "then", "next", "after", "following", 
                        "meanwhile", "suddenly", "as", "while", "now",
                        "opens", "enters", "steps", "moves", "turns"
                    ]
                    
                    has_continuity = any(word in scene2_desc for word in continuity_words)
                    
                    if has_continuity:
                        print(f"     ✅ Good transition flow detected")
                        continuity_score += 1
                    else:
                        print(f"     ⚠️  Limited transition indicators")
                    
                    total_checks += 1
                
                # Overall assessment
                if total_checks > 0:
                    continuity_percentage = (continuity_score / total_checks) * 100
                    print(f"\n   📊 Continuity Score: {continuity_score}/{total_checks} ({continuity_percentage:.0f}%)")
                    
                    if continuity_percentage >= 80:
                        print(f"   🎉 EXCELLENT scene continuity!")
                        return True
                    elif continuity_percentage >= 60:
                        print(f"   ✅ GOOD scene continuity")
                        return True
                    else:
                        print(f"   ❌ POOR scene continuity")
                        return False
                else:
                    print(f"   ⚠️  Unable to assess continuity")
                    return False
            else:
                print(f"   ❌ No scripts generated")
                return False
        else:
            print(f"   ❌ API Error: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"   ❌ Test failed: {e}")
        return False

def main():
    """Run multiple continuity test scenarios"""
    print("🎬 AI Video Script Generator - Scene Continuity Verification")
    print("=" * 70)
    
    test_scenarios = [
        ("Birthday Party Surprise", {
            "mode": "birthday",
            "primaryName": "Sarah",
            "guestCharacter": "Chris Hemsworth",
            "visualStyle": "cinematic",
            "tone": "wholesome"
        }),
        ("Event Celebration", {
            "mode": "event",
            "primaryName": "Michael",
            "guestCharacter": "Dwayne Johnson",
            "visualStyle": "semi-realistic",
            "tone": "over-the-top"
        })
    ]
    
    results = []
    
    for test_name, request_data in test_scenarios:
        result = test_continuity_scenario(test_name, request_data)
        results.append((test_name, result))
        time.sleep(2)  # Brief pause between tests
    
    # Summary
    print("\n" + "=" * 70)
    print("📊 SCENE CONTINUITY TEST SUMMARY")
    print("=" * 70)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} {test_name}")
    
    print(f"\n🎯 Results: {passed}/{total} continuity tests passed")
    
    if passed == total:
        print("🎉 Scene continuity improvements are working excellently!")
        return True
    else:
        print("⚠️  Some continuity issues detected.")
        return False

if __name__ == "__main__":
    success = main()