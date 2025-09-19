
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def solve():
    ai_answer = None
    if request.method == 'POST':
        user_question = request.form['user_question']
        # Placeholder for AI model integration
        ai_answer = f"AI answer to: {user_question}"
    return render_template('questions.html', ai_answer=ai_answer)

if __name__ == '__main__':
    app.run(debug=True)
