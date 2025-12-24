import { SSEEvent } from "./types"

export function startSSEStream(
  jobId: string,
  onEvent: (event: SSEEvent) => void,
  onError?: () => void
) {
  const eventSource = new EventSource(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/stream/${jobId}`
  )

  eventSource.onmessage = (event) => {
    try {
      const parsed: SSEEvent = JSON.parse(event.data)
      onEvent(parsed)
    } catch (err) {
      console.error("Failed to parse SSE event", err)
    }
  }

  eventSource.onerror = (err) => {
    console.error("SSE error", err)
    eventSource.close()
    onError?.()
  }

  return () => {
    eventSource.close()
  }
}
