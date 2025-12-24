from typing import Literal, Optional
from pydantic import BaseModel

class BaseEvent(BaseModel):
    type: str

class TypingStartEvent(BaseEvent):
    type: Literal["typing_start"] = "typing_start"

class ToolCallEvent(BaseEvent):
    type: Literal["tool_call"] = "tool_call"
    tool: str

class TextChunkEvent(BaseEvent):
    type: Literal["text_chunk"] = "text_chunk"
    content: str

class CitationEvent(BaseEvent):
    type: Literal["citation"] = "citation"
    id: int
    source_id: str
    page: int

class DoneEvent(BaseEvent):
    type: Literal["done"] = "done"

class ErrorEvent(BaseEvent):
    type: Literal["error_event"] = "error_event"
    message: str
    code: Optional[str] = None
