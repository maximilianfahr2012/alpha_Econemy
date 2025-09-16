from flask import Flask, render_template, request, jsonify

app = Flask(_name_)

# Beispiel-Dokumente mit Bild-URLs
DOCUMENTS = [
    {"title": "Python Logo", "content": "Das offizielle Python Logo.", "image": "https://www.python.org/static/community_logos/python-logo.png"},
    {"title": "Flask Logo", "content": "Logo von Flask Webframework.", "image": "https://flask.palletsprojects.com/en/2.3.x/_images/flask-logo.png"},
    {"title": "JavaScript Logo", "content": "JS Logo für Webentwicklung.", "image": "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"},
    {"title": "Well Logo", "content": "Ein Beispielbild für Well.", "image": "https://via.placeholder.com/150"}
]

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/search', methods=['POST'])
def search():
    query = request.json.get('query', '').lower()
    results = []
    for doc in DOCUMENTS:
        if query in doc['title'].lower() or query in doc['content'].lower():
            results.append(doc)
    return jsonify(results)

if _name_ == "_main_":
    app.run(debug=True)