# app/utils/sse.py
import json

def sse_format(event: dict) -> str:
    return f"event: message\ndata: {json.dumps(event)}\n\n"
