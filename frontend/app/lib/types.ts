export type SSEEvent =
  | TypingStartEvent
  | ToolCallEvent
  | TextChunkEvent
  | CitationEvent
  | DoneEvent
  | ErrorEvent

export interface BaseEvent {
  type: string
}

export interface TypingStartEvent extends BaseEvent {
  type: "typing_start"
}

export interface ToolCallEvent extends BaseEvent {
  type: "tool_call"
  tool: string
}

export interface TextChunkEvent extends BaseEvent {
  type: "text_chunk"
  content: string
}

export interface CitationEvent extends BaseEvent {
  type: "citation"
  id: number
  source_id: string
  page: number
}

export interface DoneEvent extends BaseEvent {
  type: "done"
}

export interface ErrorEvent extends BaseEvent {
  type: "error_event"
  message: string
  code?: string
}
