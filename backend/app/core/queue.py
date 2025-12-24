import asyncio
from typing import Dict

job_queue: asyncio.Queue = asyncio.Queue()
job_results: Dict[str, asyncio.Queue] = {}