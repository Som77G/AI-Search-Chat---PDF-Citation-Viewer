import asyncio
from app.pdf_store.vector_store import ChromaVectorStore
from app.core.events import (
    TypingStartEvent,
    ToolCallEvent,
    TextChunkEvent,
    CitationEvent,
    DoneEvent,
)
from app.services.llm import stream_llm_answer

vector_store = ChromaVectorStore()  # Persistent Chroma DB


async def llm_pipeline(query: str, event_queue: asyncio.Queue):
    # Typing indicator
    await event_queue.put(TypingStartEvent().model_dump())

    # Tool call: searching documents
    await event_queue.put(
        ToolCallEvent(tool="searching_documents").model_dump()
    )

    # Vector similarity search
    search_results = vector_store.search(
        query=query,
        top_k=5
    )

    print("Similar searches regarding the query: \n", search_results, "\n")
    # search_results = List[Dict]
    # Each dict has: pdf_id, page, sentence_index, text

    # Tool call: generating answer
    await event_queue.put(
        ToolCallEvent(tool="generating_answer").model_dump()
    )

    # Stream LLM answer token-by-token
    async for event in stream_llm_answer(query, search_results):
        await event_queue.put(
            event
        )

    # Signal completion
    await event_queue.put(DoneEvent().model_dump())
