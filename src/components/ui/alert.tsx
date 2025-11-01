"use client"

import { AlertCircle } from 'lucide-react';

export function Alert({ title, message, variant = 'destructive' }: { title?: string; message?: string; variant?: 'destructive' | 'warning' | 'info' | 'success' }) {
  const color = variant === 'destructive' ? 'bg-red-50 text-red-700' : variant === 'warning' ? 'bg-yellow-50 text-yellow-700' : variant === 'success' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
  return (
    <div className={`p-3 rounded-md border ${color} border-transparent flex items-start gap-2`}>
      <AlertCircle className="h-5 w-5" />
      <div>
        {title && <div className="font-medium">{title}</div>}
        {message && <div className="text-sm text-muted-foreground">{message}</div>}
      </div>
    </div>
  )
}
