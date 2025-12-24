import { Citation } from "../../store/chatStore"
import { usePdfStore } from "../../store/pdfStore"

export default function SourceCards({ citations }: { citations: Citation[] }) {
  const openPdf = usePdfStore((s) => s.openPdf)

  // Group citations by sourceId
  const grouped = citations.reduce<Record<string, Citation[]>>((acc, c) => {
    acc[c.source_id] ??= []
    acc[c.source_id].push(c)
    return acc
  }, {})

  return (
    <div className="mt-3 border-t pt-2">
      <div className="text-xs bg-[var(--background)] text-[var(--foreground)] mb-2">Sources</div>

      <div className="space-y-2">
        {Object.entries(grouped).map(([sourceId, cites]) => (
          <div
            key={sourceId}
            className="flex items-center justify-between bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 text-sm"
          >
            <div>
              <span className="font-medium">{sourceId}</span>
              <span className="text-xs bg-[var(--background)] text-[var(--foreground)] ml-2">
                pages {cites.map((c) => c.page).join(", ")}
              </span>
            </div>

            <button
              onClick={() => openPdf(sourceId, cites[0].page)}
              className="text-xs underline"
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
