import json
import sys
from pathlib import Path

import firebase_admin
from firebase_admin import credentials, firestore
import ctypes
import time
import atexit
import subprocess

# --- Configuration (kept out of the source code) -----------------------------
# Copy config.example.json to config.json and fill in your values.
BASE_DIR = Path(__file__).resolve().parent
CONFIG_PATH = BASE_DIR / "config.json"

if not CONFIG_PATH.exists():
    sys.exit("config.json not found. Copy config.example.json to config.json and fill it in.")

with open(CONFIG_PATH, encoding="utf-8") as f:
    config = json.load(f)

DEVICE_ID = config["device_id"]
SERVICE_ACCOUNT_PATH = BASE_DIR / config.get("service_account_path", "serviceAccountKey.json")
# -----------------------------------------------------------------------------

cred = credentials.Certificate(str(SERVICE_ACCOUNT_PATH))
firebase_admin.initialize_app(cred)

db = firestore.client()

print(f"Agent running... Device: {DEVICE_ID}")

db.collection("Devices").document(DEVICE_ID).set({
    "status": "online"
}, merge=True)
print("Status: Online!")

def log_event(event_type):
    """Write an event that is shown in the app's Activity screen."""
    try:
        db.collection("activity").add({
            "deviceId": DEVICE_ID,
            "type": event_type,
            "timestamp": firestore.SERVER_TIMESTAMP,
        })
    except Exception as e:
        print(f"Could not log event: {e}")

def on_exit():
    db.collection("Devices").document(DEVICE_ID).set({
        "status": "offline"
    }, merge=True)
    log_event("agent_offline")

atexit.register(on_exit)
log_event("agent_online")

def lock_screen():
    ctypes.windll.user32.LockWorkStation()

def is_user_logged_in():
    # LogonUI.exe chal rahi hai = screen locked
    # LogonUI.exe nahi chal rahi = user logged in hai
    try:
        result = subprocess.check_output(
            'tasklist /FI "IMAGENAME eq LogonUI.exe" /FO CSV /NH',
            stderr=subprocess.DEVNULL,
            shell=True
        ).decode('utf-8', errors='ignore')

        if "LogonUI.exe" in result:
            return False  # Lock screen chal rahi hai = user logged in NAHI
        else:
            return True   # LogonUI nahi = user logged in hai
    except:
        return True

processed = set()
was_locked = False

while True:
    try:
        # Firebase se pending commands lo
        docs = db.collection("commands").where(
            filter=firestore.FieldFilter("status", "==", "pending")
        ).where(
            filter=firestore.FieldFilter("deviceId", "==", DEVICE_ID)
        ).stream()

        for doc in docs:
            if doc.id not in processed:
                data = doc.to_dict()
                command = data.get("command", "")
                print(f"Command received: {command}")

                result = "done"
                try:
                    if command == "lock":
                        lock_screen()
                        was_locked = True
                        time.sleep(2)  # Windows ko lock hone do
                        db.collection("Devices").document(DEVICE_ID).set(
                            {"status": "locked"}, merge=True)
                        print("Locked! ✓")

                    elif command == "unlock":
                        # Sirf Firebase status update karo
                        # Real unlock tab hoga jab user password dale
                        db.collection("Devices").document(DEVICE_ID).set(
                            {"status": "online"}, merge=True)
                        was_locked = False
                        print("Unlock command noted!")
                except Exception as cmd_error:
                    print(f"Command failed: {cmd_error}")
                    result = "failed"

                db.collection("commands").document(doc.id).set(
                    {"status": result}, merge=True)
                processed.add(doc.id)

        # Sirf tab check karo jab PC locked ho
        if was_locked:
            user_logged_in = is_user_logged_in()
            if user_logged_in:
                # User ny password dal diya
                print("User logged in — status: online!")
                log_event("login_detected")
                db.collection("Devices").document(DEVICE_ID).set(
                    {"status": "online"}, merge=True)
                was_locked = False

    except Exception as e:
        print(f"Error: {e}")

    time.sleep(3)