"use client"

import { Worker, Viewer } from "@react-pdf-viewer/core"
import "@react-pdf-viewer/core/lib/styles/index.css"

import { usePdfStore } from "../../store/pdfStore"
import { motion, AnimatePresence } from "framer-motion"

export default function PdfViewer() {
  const { isOpen, pdfId, page, closePdf } = usePdfStore()

  if (!pdfId) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed right-0 top-0 h-full w-full md:w-[40%] bg-[var(--background)] shadow-lg z-50"
        >
          <div className="flex items-center justify-between p-3 border-b">
            <span className="font-medium">Source Document</span>
            <button
              onClick={closePdf}
              className="text-sm px-2 py-1 border rounded"
            >
              Close
            </button>
          </div>

          <div className="h-[calc(100%-48px)]">
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
              <Viewer
                fileUrl={`/pdfs/${pdfId}.pdf`}
                initialPage={page? page - 1:0}
              />
            </Worker>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
