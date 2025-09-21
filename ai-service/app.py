from flask import Flask, request, jsonify
from flask_cors import CORS
import json
from learning_detector import LearningStyleDetector
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

detector = LearningStyleDetector()

@app.route('/analyze-content', methods=['POST'])
def analyze_content():
    """Analyze video content for educational value and learning style optimization"""
    try:
        data = request.get_json()
        video_transcript = data.get('transcript', '')
        video_title = data.get('title', '')
        
        analysis = detector.analyze_educational_content(video_transcript, video_title)
        
        return jsonify({
            'success': True,
            'analysis': analysis
        })
    except Exception as e:
        return jsonify({
            'success': False, 
            'error': str(e)
        }), 500

@app.route('/optimize-for-learning-style', methods=['POST'])
def optimize_for_learning_style():
    """Generate adaptive content based on detected learning style"""
    try:
        data = request.get_json()
        learning_style = data.get('learning_style', 'mixed')
        video_content = data.get('video_content', {})
        
        optimizations = detector.generate_adaptations(learning_style, video_content)
        
        return jsonify({
            'success': True,
            'optimizations': optimizations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/generate-personalized-quiz', methods=['POST'])
def generate_personalized_quiz():
    """Generate quiz questions based on learning style and content"""
    try:
        data = request.get_json()
        transcript = data.get('transcript', '')
        learning_style = data.get('learning_style', 'mixed')
        
        quiz = detector.generate_personalized_quiz(transcript, learning_style)
        
        return jsonify({
            'success': True,
            'quiz': quiz
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001)
