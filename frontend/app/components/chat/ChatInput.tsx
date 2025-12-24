"use client"

import { useState } from "react"
import { useChatStore } from "../../store/chatStore"
import { startSSEStream } from "../../lib/sseClient"
import { SSEEvent } from "../../lib/types"
import { BACKEND_URL } from "../../lib/config"

export default function ChatInput() {
  const [input, setInput] = useState("")
  const {
    addUserMessage,
    startAssistantMessage,
    appendAssistantText,
    addToolCall,
    addCitation,
    finishStreaming
  } = useChatStore()

  const onSubmit = async () => {
    if (!input.trim()) return

    const query = input
    setInput("")

    // Add user message
    addUserMessage(query)

    // Create assistant message placeholder
    const assistantId = startAssistantMessage()

    // POST query
    const res = await fetch(`${BACKEND_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    })

    const { job_id } = await res.json()

    // Start SSE stream
    const stopStream = startSSEStream(
      job_id,
      (event: SSEEvent) => {
        switch (event.type) {
          case "typing_start":
            // already handled by startAssistantMessage
            break

          case "text_chunk":
            appendAssistantText(assistantId, event.content)
            break

          case "tool_call":
            addToolCall(assistantId, event.tool)
            break

          case "citation":
            addCitation(assistantId, {
              id: event.id,
              source_id: event.source_id,
              page: event.page
            })
            break

          case "done":
            finishStreaming()
            stopStream()
            break

          case "error_event":
            console.error(event.message)
            finishStreaming()
            stopStream()
            break
        }
      },
      () => {
        finishStreaming()
      }
    )
  }

  return (
    <div className="mt-4 flex gap-2">
      <input
        className="flex-1 border rounded px-3 py-2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask a question..."
        onKeyDown={(e) => e.key === "Enter" && onSubmit()}
      />
      <button
        onClick={onSubmit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </div>
  )
}
