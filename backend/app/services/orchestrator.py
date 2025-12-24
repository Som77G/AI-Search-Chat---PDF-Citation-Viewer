import asyncio
from app.core.queue import job_queue, job_results
from app.services.llm_pipeline import llm_pipeline
from app.core.events import ErrorEvent


async def orchestrator_worker():
    while True:
        job = await job_queue.get()
        job_id = job["job_id"]
        query = job["query"]

        event_queue = job_results[job_id]

        try:
            await llm_pipeline(query, event_queue)
        except Exception as e:
            await event_queue.put(
                await event_queue.put(
                    ErrorEvent(
                        message=str(e),
                        code=e.__class__.__name__
                    ).model_dump()
                )
            )
        finally:
            job_queue.task_done()
