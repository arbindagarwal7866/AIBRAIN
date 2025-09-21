import re
import json
from typing import Dict, List, Any
import openai
import os

class LearningStyleDetector:
    def __init__(self):
        # In production, use OpenAI API
        # openai.api_key = os.getenv('OPENAI_API_KEY')
        pass
    
    def analyze_educational_content(self, transcript: str, title: str) -> Dict[str, Any]:
        """Analyze video content for educational value and style optimization opportunities"""
        
        # Simple pattern matching for hackathon demo
        visual_indicators = len(re.findall(r'\b(diagram|chart|graph|visual|see|look|picture|image)\b', transcript.lower()))
        audio_indicators = len(re.findall(r'\b(listen|hear|sound|explain|discuss|talk)\b', transcript.lower()))
        kinesthetic_indicators = len(re.findall(r'\b(do|practice|try|hands-on|step|action|build)\b', transcript.lower()))
        
        # Calculate educational score
        educational_keywords = len(re.findall(r'\b(learn|understand|concept|theory|principle|method|technique|study)\b', transcript.lower()))
        educational_score = min(educational_keywords / 5 * 10, 10)  # Scale to 1-10
        
        # Determine primary learning style compatibility
        total_indicators = visual_indicators + audio_indicators + kinesthetic_indicators
        if total_indicators > 0:
            visual_ratio = visual_indicators / total_indicators
            audio_ratio = audio_indicators / total_indicators  
            kinesthetic_ratio = kinesthetic_indicators / total_indicators
        else:
            visual_ratio = audio_ratio = kinesthetic_ratio = 0.33
        
        return {
            'educational_score': round(educational_score, 1),
            'learning_style_compatibility': {
                'visual': round(visual_ratio * 100, 1),
                'auditory': round(audio_ratio * 100, 1),
                'kinesthetic': round(kinesthetic_ratio * 100, 1)
            },
            'content_indicators': {
                'visual_elements': visual_indicators,
                'audio_elements': audio_indicators,
                'hands_on_elements': kinesthetic_indicators
            },
            'optimization_opportunities': self._identify_optimization_opportunities(
                visual_indicators, audio_indicators, kinesthetic_indicators, transcript
            )
        }
    
    def _identify_optimization_opportunities(self, visual: int, audio: int, kinesthetic: int, transcript: str) -> List[str]:
        """Identify ways to adapt content for different learning styles"""
        opportunities = []
        
        if visual < 2:
            opportunities.append("Add visual diagrams or charts to support visual learners")
        if audio < 2:
            opportunities.append("Include detailed verbal explanations for auditory learners")
        if kinesthetic < 2:
            opportunities.append("Add practical exercises or step-by-step demonstrations")
            
        # Content-specific opportunities
        if 'equation' in transcript.lower() or 'formula' in transcript.lower():
            opportunities.append("Show step-by-step mathematical workings visually")
        if 'concept' in transcript.lower():
            opportunities.append("Provide real-world analogies and examples")
            
        return opportunities
    
    def generate_adaptations(self, learning_style: str, video_content: Dict) -> Dict[str, Any]:
        """Generate specific adaptations based on learning style"""
        
        adaptations = {
            'visual': {
                'ui_changes': {
                    'highlight_visual_elements': True,
                    'show_transcript_with_timestamps': True,
                    'display_key_concepts_sidebar': True,
                    'enable_note_taking_overlay': True
                },
                'content_suggestions': [
                    "Focus on diagrams and visual demonstrations",
                    "Pause at visual elements for processing time", 
                    "Use color-coding for different concepts"
                ],
                'interaction_hints': [
                    "Click on visual elements for detailed explanations",
                    "Use the note-taking tool to capture key visual insights"
                ]
            },
            'auditory': {
                'ui_changes': {
                    'minimize_visual_distractions': True,
                    'emphasize_audio_controls': True,
                    'show_audio_waveform': True,
                    'enable_playback_speed_control': True
                },
                'content_suggestions': [
                    "Focus on clear verbal explanations",
                    "Listen to content without visual distractions",
                    "Use audio-only mode when available"
                ],
                'interaction_hints': [
                    "Adjust playback speed for optimal comprehension",
                    "Use audio-only mode to focus on explanations"
                ]
            },
            'kinesthetic': {
                'ui_changes': {
                    'break_into_micro_segments': True,
                    'add_interaction_checkpoints': True,
                    'enable_gesture_controls': True,
                    'show_progress_in_small_chunks': True
                },
                'content_suggestions': [
                    "Break content into short, actionable segments",
                    "Include hands-on practice opportunities",
                    "Provide immediate application examples"
                ],
                'interaction_hints': [
                    "Take breaks between segments to process information",
                    "Try the concepts practically as you learn"
                ]
            },
            'mixed': {
                'ui_changes': {
                    'provide_multiple_view_modes': True,
                    'allow_customizable_interface': True,
                    'show_learning_style_switcher': True
                },
                'content_suggestions': [
                    "Experiment with different viewing modes",
                    "Combine visual, auditory, and practical approaches"
                ],
                'interaction_hints': [
                    "Switch between learning modes to find what works best",
                    "Use all available learning tools and features"
                ]
            }
        }
        
        return adaptations.get(learning_style, adaptations['mixed'])
    
    def generate_personalized_quiz(self, transcript: str, learning_style: str) -> Dict[str, Any]:
        """Generate quiz questions tailored to learning style"""
        
        # Extract key concepts (simple keyword extraction for demo)
        key_concepts = re.findall(r'\b[A-Z][a-z]*(?:\s+[A-Z][a-z]*)*\b', transcript)[:5]
        
        # Generate different question types based on learning style
        questions = []
        
        if learning_style == 'visual':
            questions = [
                {
                    "type": "visual_identification",
                    "question": f"Which diagram best represents the concept of {key_concepts[0] if key_concepts else 'the main topic'}?",
                    "options": ["Diagram A", "Diagram B", "Diagram C", "Diagram D"],
                    "correct": 0,
                    "explanation": "Visual learners benefit from diagram-based questions"
                }
            ]
        elif learning_style == 'auditory':
            questions = [
                {
                    "type": "definition_explanation", 
                    "question": f"Explain in your own words what {key_concepts[0] if key_concepts else 'the main concept'} means",
                    "type": "short_answer",
                    "sample_answer": "A clear verbal explanation of the concept",
                    "explanation": "Auditory learners excel at verbal explanations"
                }
            ]
        elif learning_style == 'kinesthetic':
            questions = [
                {
                    "type": "practical_application",
                    "question": f"What would you do first to apply {key_concepts[0] if key_concepts else 'this concept'} in a real situation?",
                    "options": ["Step A", "Step B", "Step C", "Step D"], 
                    "correct": 0,
                    "explanation": "Kinesthetic learners prefer action-oriented questions"
                }
            ]
        else:
            # Mixed learning style - variety of question types
            questions = [
                {
                    "type": "multiple_choice",
                    "question": f"What is the key principle behind {key_concepts[0] if key_concepts else 'this topic'}?",
                    "options": ["Option A", "Option B", "Option C", "Option D"],
                    "correct": 0,
                    "explanation": "Mixed approach with standard comprehension questions"
                }
            ]
        
        return {
            'questions': questions,
            'learning_style_optimized': learning_style,
            'estimated_time': len(questions) * 2,  # 2 minutes per question
            'difficulty': 'adaptive'
        }