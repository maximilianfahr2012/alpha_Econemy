from flask import Flask, request, jsonify
from datetime import datetime, timedelta

app = Flask(__name__)

# Sensordaten speichern
sensor_data = {"soil": None, "temp": None, "hum": None, "pressure": None, "last_update": None}

# Relais / Timer
relay_state = {"on": False, "timer_end": None}

@app.route("/api/data", methods=["POST"])
def receive_data():
    global sensor_data
    data = request.json
    sensor_data.update(data)
    sensor_data["last_update"] = datetime.now().isoformat()
    return jsonify({"status":"ok"}), 200

@app.route("/api/data", methods=["GET"])
def get_data():
    return jsonify(sensor_data)

@app.route("/api/control", methods=["POST"])
def control_relay():
    global relay_state
    cmd = request.json
    if cmd.get("relay") == "on":
        relay_state["on"] = True
        if "duration" in cmd:
            relay_state["timer_end"] = datetime.now() + timedelta(seconds=cmd["duration"])
    elif cmd.get("relay") == "off":
        relay_state["on"] = False
        relay_state["timer_end"] = None
    return jsonify(relay_state)

@app.route("/api/control", methods=["GET"])
def get_control():
    # Timer prüfen
    if relay_state["timer_end"] and datetime.now() > relay_state["timer_end"]:
        relay_state["on"] = False
        relay_state["timer_end"] = None
    return jsonify(relay_state)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
