"use client"

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { db, Task } from '@/lib/db'
import { useEffect, useState } from 'react'

export function TaskForm({ onDone, editTask }: { onDone?: () => void; editTask?: Task | null }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<any>({ description: '', projectId: null, status: 'Pendiente', priority: 'Media', userId: null, dateline: '' })

  useEffect(() => {
    if (editTask) setForm(editTask)
  }, [editTask])

  const handleSubmit = (e?: any) => {
    e?.preventDefault()
    if (editTask) {
      db.updateTask(editTask.id, form)
    } else {
      db.addTask(form)
    }
    onDone?.()
    setOpen(false)
    setForm({ description: '', projectId: null, status: 'Pendiente', priority: 'Media', userId: null, dateline: '' })
  }

  const projects = db.getProjects()
  const members = db.getMembers()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">{editTask ? 'Editar' : 'Nueva Tarea'}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editTask ? 'Editar Tarea' : 'Crear Tarea'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-2">
          <div>
            <Label>Descripción</Label>
            <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <Label>Proyecto</Label>
            <select value={form.projectId ?? ''} onChange={(e) => setForm({ ...form, projectId: e.target.value ? Number(e.target.value) : null })} className="w-full p-2 border rounded-md bg-transparent border-input text-foreground">
              <option value="">-- Selecciona --</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <Label>Asignado a</Label>
            <select value={form.userId ?? ''} onChange={(e) => setForm({ ...form, userId: e.target.value ? Number(e.target.value) : null })} className="w-full p-2 border rounded-md bg-transparent border-input text-foreground">
              <option value="">-- Selecciona --</option>
              {members.map(m => <option key={m.userId} value={m.userId}>{m.name}</option>)}
            </select>
          </div>
          <div>
            <Label>Estado</Label>
            <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="En progreso">En progreso</SelectItem>
                <SelectItem value="Completado">Completado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Prioridad</Label>
            <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Baja">Baja</SelectItem>
                <SelectItem value="Media">Media</SelectItem>
                <SelectItem value="Alta">Alta</SelectItem>
                <SelectItem value="Urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Fecha límite</Label>
            <Calendar value={form.dateline} onChange={(v) => setForm({ ...form, dateline: v })} />
          </div>
          <div className="flex gap-2 justify-end mt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
