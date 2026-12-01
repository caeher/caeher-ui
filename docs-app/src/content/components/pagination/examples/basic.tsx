import * as React from "react"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@caeher/ui"

const TOTAL = 10

export default function PaginationBasic() {
  const [page, setPage] = React.useState(1)
  const go = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault()
    setPage(Math.min(TOTAL, Math.max(1, p)))
  }
  const pages = [1, 2, 3].map((n) => Math.min(Math.max(page - 1, 1), TOTAL - 2) + n - 1)

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" onClick={go(page - 1)} aria-disabled={page === 1} />
        </PaginationItem>
        {pages.map((p) => (
          <PaginationItem key={p}>
            <PaginationLink href="#" isActive={p === page} onClick={go(p)}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        {pages[2] < TOTAL && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationNext href="#" onClick={go(page + 1)} aria-disabled={page === TOTAL} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
