import os
import urllib.request

MODELS_DIR = os.path.join("public", "models")
os.makedirs(MODELS_DIR, exist_ok=True)

BASE_URL = "https://raw.githubusercontent.com/vladmandic/face-api/master/model/"

FILES = [
    "tiny_face_detector_model-weights_manifest.json",
    "tiny_face_detector_model.bin",
    "face_landmark_68_model-weights_manifest.json",
    "face_landmark_68_model.bin",
    "face_landmark_68_tiny_model-weights_manifest.json",
    "face_landmark_68_tiny_model.bin"
]

for file_name in FILES:
    url = BASE_URL + file_name
    dest_path = os.path.join(MODELS_DIR, file_name)
    print(f"Downloading {file_name}...")
    try:
        urllib.request.urlretrieve(url, dest_path)
        print(f"Successfully downloaded {file_name}")
    except Exception as e:
        print(f"Failed to download {file_name}: {e}")

print("All downloads complete!")
