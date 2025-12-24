import asyncio
from typing import List, Dict

async def stream_llm_answer(query: str, contexts: List[Dict]):
    citation_map = {}
    for idx, ctx in enumerate(contexts, start=1):
        citation_map[idx] = {
            "id": idx,
            "source_id": ctx["pdf_id"],
            "page": ctx["page"],
            "text": ctx["text"],
        }

    intro = f"Based on the documents, here is the answer to your question:\n\n"
    for token in intro.split():
        await asyncio.sleep(0.03)
        yield {
            "type": "text_chunk",
            "content": token + " "
        }

    # ---- STREAM EACH CONTEXT SENTENCE WITH CITATION ----
    for citation_id, ctx in enumerate(contexts, start=1):
        sentence = ctx["text"].strip()

        # Stream sentence tokens
        for token in sentence.split():
            await asyncio.sleep(0.03)
            yield {
                "type": "text_chunk",
                "content": token + " "
            }

        # Append inline citation
        yield {
            "type": "text_chunk",
            "content": f"[{citation_id}] "
        }

        # Immediately emit citation metadata
        yield {
            "type": "citation",
            "id": citation_id,
            "source_id": ctx["pdf_id"],
            "page": ctx["page"]
        }

        # New line between sentences
        yield {
            "type": "text_chunk",
            "content": "\n"
        }

