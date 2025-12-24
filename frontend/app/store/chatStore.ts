import { create } from "zustand"

export type Citation = {
  id: number
  source_id: string
  page: number
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  citations?: Citation[]
  toolCalls?: string[]
}

interface ChatState {
  messages: ChatMessage[]
  streaming: boolean
  addUserMessage: (content: string) => void
  startAssistantMessage: () => string
  appendAssistantText: (id: string, text: string) => void
  addToolCall: (id: string, tool: string) => void
  addCitation: (
    id: string,
    citation: { id: number; source_id: string; page: number }
  ) => void
  finishStreaming: () => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  streaming: false,

  addUserMessage: (content) =>
    set((state) => ({
      messages: [
        ...state.messages,
        { id: crypto.randomUUID(), role: "user", content }
      ]
    })),

  startAssistantMessage: () => {
    const id = crypto.randomUUID()
    set((state) => ({
      streaming: true,
      messages: [
        ...state.messages,
        { id, role: "assistant", content: "", citations: [], toolCalls: [] }
      ]
    }))
    return id
  },

  appendAssistantText: (id, text) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, content: m.content + text } : m
      )
    })),

  addToolCall: (id, tool) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id
          ? { ...m, toolCalls: [...(m.toolCalls || []), tool] }
          : m
      )
    })),

  addCitation: (id, citation) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id
          ? { ...m, citations: [...(m.citations || []), citation] }
          : m
      )
    })),

  finishStreaming: () => set({ streaming: false })
}))
