# Import necessary libraries
from flask import Flask, request, jsonify  # Flask core modules
from flask_cors import CORS  # Enable Cross-Origin Resource Sharing (allow React frontend to access this API)

import re  # Regular expressions for password validation
import random  # For random password generation
import string  # For letters, digits, symbols

# ----------------------
# Create Flask app
# ----------------------
app = Flask(__name__)  # Initialize Flask application
CORS(app)  # Enable CORS so frontend (React) can make requests without CORS errors

# ----------------------
# Password Utility Functions
# ----------------------

def check_password_strength(password):
    """
    Check the strength of a password based on several criteria:
      - Minimum length of 8 characters
      - Contains at least one lowercase letter
      - Contains at least one uppercase letter
      - Contains at least one digit
      - Contains at least one special symbol
    Returns: "Weak", "Medium", or "Strong"
    """
    # Check if password meets criteria
    length_error = len(password) < 8
    lowercase_error = re.search(r"[a-z]", password) is None
    uppercase_error = re.search(r"[A-Z]", password) is None
    digit_error = re.search(r"\d", password) is None
    symbol_error = re.search(r"[!@#$%^&*()<>?:{}]", password) is None

    # Count number of errors
    errors = [length_error, lowercase_error, uppercase_error, digit_error, symbol_error]
    error_count = sum(errors)

    # Determine password strength based on number of errors
    if error_count == 0:
        return "Strong"
    elif error_count <= 2:
        return "Medium"
    else:
        return "Weak"

def generate_strong_password(length=12):
    """
    Generate a random strong password with letters, digits, and symbols.
    Minimum length is 8.
    """
    if length < 8:
        length = 8  # Ensure password is at least 8 characters

    # Define possible characters for the password
    characters = string.ascii_letters + string.digits + "!@#$%^&*()<>?:{}"

    # Randomly select characters to form the password
    return ''.join(random.choice(characters) for _ in range(length))

# ----------------------
# API Routes
# ----------------------

@app.route('/check', methods=['POST'])
def check():
    """
    POST API endpoint to check password strength.
    Expects JSON payload like: { "password": "YourPassword123!" }
    Returns JSON: { "strength": "Weak" | "Medium" | "Strong" }
    """
    data = request.json  # Get JSON data from request
    password = data.get("password", "")  # Extract password or use empty string if missing
    return jsonify({"strength": check_password_strength(password)})

@app.route('/generate', methods=['GET'])
def generate():
    """
    GET API endpoint to generate a random strong password.
    Optional query parameter: length (default 12)
    Returns JSON: { "password": "GeneratedPassword123!" }
    """
    length = request.args.get("length", default=12, type=int)  # Get length from query parameter
    return jsonify({"password": generate_strong_password(length)})

# ----------------------
# Run Flask server
# ----------------------
if __name__ == "__main__":
    app.run(debug=True)  # Run server in debug mode for development
