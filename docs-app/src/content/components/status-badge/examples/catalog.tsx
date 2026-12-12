import { StatusBadge, STATUS_CATALOG } from "@caeher/ui"

export default function StatusBadgeCatalog() {
  return (
    <div className="flex max-w-xl flex-wrap justify-center gap-2">
      {Object.keys(STATUS_CATALOG).map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  )
}
