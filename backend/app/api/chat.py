import uuid
import asyncio
from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse
from app.utils.sse import sse_format
from app.models.chat import ChatRequest, ChatResponse
from app.core.queue import job_queue, job_results

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def create_chat(request: ChatRequest):
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    job_id = str(uuid.uuid4())
    event_queue = asyncio.Queue()

    job_results[job_id] = event_queue

    try:
        await job_queue.put({
            "job_id": job_id,
            "query": request.query
        })
    except Exception:
        del job_results[job_id]
        raise HTTPException(status_code=500, detail="Failed to enqueue job")

    return ChatResponse(job_id=job_id)


@router.get("/chat/stream/{job_id}")
async def stream_chat(job_id: str, request: Request):

    async def event_generator():
        events_queue = job_results.get(job_id)
        if not events_queue:
            return

        while True:
            if await request.is_disconnected():
                break

            event = await events_queue.get()
            yield sse_format(event)

            if event["type"] == "done":
                break

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream"
    )
