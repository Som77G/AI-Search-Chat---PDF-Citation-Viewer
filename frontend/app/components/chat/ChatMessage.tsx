import { ChatMessage as ChatMessageType } from "../../store/chatStore"
import StreamingCursor from "./StreamingCursor"
import { useChatStore } from "../../store/chatStore"
import { usePdfStore } from "../../store/pdfStore"
import SourceCards from "./SourceCards"


export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const streaming = useChatStore((s) => s.streaming)
  const openPdf = usePdfStore((s) => s.openPdf)


  return (
    <div
      className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"}`}
    >
    <div
      className={`p-3 rounded ${
        message.role === "user"
          ? "bg-[var(--message-bg)] text-[var(--foreground)] self-end"
          : "text-[var(--foreground)]"
      }`}
    >
      <p className="whitespace-pre-wrap">
        {message.content.split(/(\[\d+\])/g).map((part, i) => {
            const match = part.match(/\[(\d+)\]/)
            if (!match) return <span key={i}>{part}</span>

            const id = Number(match[1])
            const citation = message.citations?.find((c) => c.id === id)
            if (!citation) return part

            return (
            <button
                key={i}
                onClick={() => openPdf(citation.source_id, citation.page)}
                className="text-blue-600 hover:underline mx-0.5"
            >
                [{id}]
            </button>
            )
        })}
      </p>


      {message.role === "assistant" && streaming && (
          <StreamingCursor />
      )}

      {message.toolCalls?.map((tool, i) => (
        <div key={i} className="text-xs text-gray-500 mt-1">
          🔍 {tool}
        </div>
      ))}

      {message.role === "assistant" &&
        message.citations &&
        message.citations.length > 0 && (
            <SourceCards citations={message.citations} />
      )}
    </div>
    </div>
  )
}
