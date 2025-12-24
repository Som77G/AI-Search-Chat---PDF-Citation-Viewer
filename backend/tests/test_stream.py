import requests
import json

job = requests.post(
    "http://localhost:8000/chat",
    json={"query": "how many types of stocks are there?"}
).json()

print("Job ID:", job["job_id"])

r = requests.get(
    f"http://localhost:8000/chat/stream/{job['job_id']}",
    stream=True
)

for line in r.iter_lines():
    if line:
        decoded = line.decode()
        print(decoded)
        if decoded.startswith("data:"):
            print(json.loads(decoded.replace("data: ", "")))
