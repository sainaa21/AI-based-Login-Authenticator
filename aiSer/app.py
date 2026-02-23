from flask import Flask, request, jsonify

app = Flask(__name__)

# Test route
@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "AI Risk Service Running"})

# Risk scoring endpoint (dummy for now)
@app.route("/risk-score", methods=["POST"])
def risk_score():
    data = request.json

    risk = 0

    # Rule 1: New device
    if data.get("isNewDevice"):
        risk += 30

    # Rule 2: New IP
    if data.get("isNewIP"):
        risk += 25

    # Rule 3: Odd login hours (midnight to 5 AM)
    login_hour = data.get("loginHour", 12)
    if login_hour >= 0 and login_hour <= 5:
        risk += 20

    # Rule 4: Multiple failed attempts
    failed_attempts = data.get("failedAttempts", 0)
    if failed_attempts > 3:
        risk += 25

    # Cap risk score at 100
    risk = min(risk, 100)

    return jsonify({
        "riskScore": risk
    })

if __name__ == "__main__":
    app.run(port=6001, debug=True)