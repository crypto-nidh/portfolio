# app.py - Python Flask Backend
from flask import Flask, render_template, request, jsonify, send_file
import json
import os
from datetime import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['UPLOAD_FOLDER'] = 'uploads'

# Load data from JSON files
def load_data(filename):
    try:
        with open(f'data/{filename}', 'r') as f:
            return json.load(f)
    except:
        return []

@app.route('/')
def index():
    # Load all data
    projects = load_data('projects.json')
    skills = load_data('skills.json')
    certs = load_data('certs.json')
    
    return render_template('index.html', 
                         projects=projects, 
                         skills=skills, 
                         certs=certs)

@app.route('/api/send_message', methods=['POST'])
def send_message():
    try:
        data = request.json
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')
        
        # Save to file or send email
        with open('messages.txt', 'a') as f:
            f.write(f"{datetime.now()}: {name} ({email}): {message}\n")
        
        return jsonify({'success': True, 'message': 'Message sent successfully!'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/download_resume')
def download_resume():
    # Path to your resume PDF
    resume_path = 'static/docs/Nidhi_Kathayat_Resume.pdf'
    return send_file(resume_path, as_attachment=True)

@app.route('/api/stats')
def get_stats():
    # You can add visitor tracking here
    return jsonify({
        'visitors': 1245,
        'projects': 5,
        'certifications': 5,
        'achievements': 4
    })

if __name__ == '__main__':
    # Create required directories
    os.makedirs('uploads', exist_ok=True)
    os.makedirs('data', exist_ok=True)
    
    app.run(debug=True, port=5000)