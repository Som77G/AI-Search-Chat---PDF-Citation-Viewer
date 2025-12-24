"use client"

import ChatInput from "./ChatInput"
import ChatMessage from "./ChatMessage"
import { useChatStore } from "../../store/chatStore"
import PdfViewer from "../pdf/PdfViewer.client"

export default function ChatContainer() {
  const messages = useChatStore((s) => s.messages)

  return (
    <div className="relative w-full max-w-3xl flex flex-col p-4">
    <div className="flex-1 space-y-4 overflow-y-auto">
        {messages.map((m) => (
        <ChatMessage key={m.id} message={m} />
        ))}
    </div>

    <ChatInput />

    <PdfViewer />
    </div>

  )
}
