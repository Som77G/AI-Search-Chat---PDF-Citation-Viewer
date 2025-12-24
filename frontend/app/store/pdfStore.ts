import { create } from "zustand"

interface PdfState {
  isOpen: boolean
  pdfId: string | null
  page: number | null

  openPdf: (pdfId: string, page: number) => void
  closePdf: () => void
}

export const usePdfStore = create<PdfState>((set) => ({
  isOpen: false,
  pdfId: null,
  page: null,

  openPdf: (pdfId, page) =>
    set({
      isOpen: true,
      pdfId,
      page
    }),

  closePdf: () =>
    set({
      isOpen: false,
      pdfId: null,
      page: null
    })
}))
