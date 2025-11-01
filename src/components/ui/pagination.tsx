"use client"

import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button className="px-3 py-1 rounded-md border border-input bg-transparent" onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1} aria-label="Anterior">
        <ChevronLeft className="size-4" />
      </button>
      <div className="text-sm">Página {page} de {totalPages}</div>
      <button className="px-3 py-1 rounded-md border border-input bg-transparent" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages} aria-label="Siguiente">
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
