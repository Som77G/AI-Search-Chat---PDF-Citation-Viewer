# AI-Search-Chat---PDF-Citation-Viewer

## Overview

This project implements a **Perplexity-style AI search chat application** with real-time streaming responses, inline citations, and PDF viewer integration.

The system allows users to ask queries, retrieves relevant content from uploaded PDFs using vector search (ChromaDB), and provides **AI-generated answers** with:

- Incremental text streaming
- Inline citations linked to source PDFs
- Tool call indicators showing reasoning steps

Unlike traditional search apps, this platform integrates **real-time AI reasoning with evidence-backed citations** for enhanced interactivity and transparency.

---

## Key Features

- Real-time AI response streaming using **Server-Sent Events (SSE)**
- Tool call indicators like "Searching documents…" and "Analyzing results…"  
- Inline citations `[1]`, `[2]` linked to PDF viewer
- Source cards below each answer showing referenced documents
- Persistent vector search with **ChromaDB**
- Responsive, mobile-first UI
- Dark/light theme toggle
- Smooth PDF viewer transitions and highlighted references
- Containerized app with docker compose

---

## Running the Project

### Prerequisites

- Docker & Docker Compose

### Environment Variables

Create a `.env` file in the frontend folder:

`NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`



### Start the System

- In the root folder:

`sudo docker compose up --build`

- Create the Persistent ChromaDb vector database(while the docker service is running):

`sudo docker compose exec backend python3 app/pdf_store/pdf_processor.py`

- Go to localhost:3000 to view the app.

## System Architecture

A Perplexity-inspired RAG (Retrieval-Augmented Generation) application featuring real-time PDF citation viewing and streaming responses.

### 1. Frontend (Next.js 14+)
**Role:** User interface and interaction layer.

#### Components
- **ChatContainer:** Centralizes chat UI and manages the primary message feed.
- **ChatMessage:** Renders user queries, AI streaming responses, inline citations, and tool-call status indicators.
- **PdfViewer:** High-performance PDF renderer with automated navigation to cited pages.
- **ThemeToggle:** Modern switch for dark/light mode synchronization.

#### State & Data Handling
- **Zustand:** Manages global state for chat history and synchronized PDF viewer coordinates.
- **SSE Client:** Subscribes to backend streams to incrementally render text chunks and citations as they arrive.
- **UI/UX:** Responsive layout with smooth animations, source metadata cards, and interactive inline citations `[n]`.

---

### 2. Backend (FastAPI + Python 3.11)
**Role:** Orchestrates vector search, LLM processing, and real-time event streaming.

#### Modules
- **Pipeline:** Manages the generative process, emitting granular events (`text_chunk`, `tool_call`, `citation`).
- **Vector Store (ChromaDB):** Handles document embeddings and similarity searches to retrieve the top-k relevant PDF contexts.
- **Event Queue:** Utilizes `asyncio.Queue` to buffer events for reliable Server-Sent Events (SSE) transmission.

#### Streaming Protocol (SSE)
The backend communicates via a sequential event lifecycle:
1. **`TypingStartEvent`**: Initial handshake upon query receipt.
2. **`ToolCallEvent`**: Notifies the UI that "searching_documents" is in progress.
3. **`CitationEvent`**: Sends metadata (PDF ID, page number) for each retrieved source.
4. **`TextChunkEvent`**: Streams the AI-generated tokens in real-time.
5. **`DoneEvent`**: Signals completion and closes the stream.

---

### 3. PDF Citation Integration
- **Context Mapping:** Each retrieved text chunk is tagged with a `pdf_id` and `page_number`.
- **Active Navigation:** Clicking an inline citation in the chat automatically updates the `PdfViewer` state, jumping to the specific page and document referenced by the AI.


## Technology Stack

- **Frontend:** Next.js 14+, TypeScript, React, Tailwind CSS, Zustand, Framer Motion  
- **Backend:** Python 3.11, FastAPI, Pydantic, asyncio, ChromaDB, sentence-transformers  
- **PDF Rendering:** `@react-pdf-viewer/core`  
- **Containerization:** Docker & Docker Compose  

## Screenshots

![App Screenshot](./frontend/public/AIChat-Dark.png)
![App Screenshot](./frontend/public/AIChat-Light.png)

## Design Decisions

For this project, we opted to use Python's asyncio.Queue as the backbone for managing streaming events between the LLM pipeline and the frontend.

- **Asynchronous Streaming Support:** It seamlessly integrates with FastAPI’s async endpoints and Server-Sent Events (SSE), enabling real-time streaming of tokens, tool calls, and citation events.



