"use client"

import { useState } from 'react';

export function Calendar({ value, onChange }: { value?: string; onChange?: (v: string) => void }) {
  const [v, setV] = useState(value ?? '')
  return (
    <input type="date" value={v} onChange={(e) => { setV(e.target.value); onChange?.(e.target.value) }} className="px-2 py-1 border rounded-md" />
  )
}
