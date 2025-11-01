"use client"

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { db, Member } from '@/lib/db'
import { useEffect, useState } from 'react'

export function MemberForm({ onDone, editMember }: { onDone?: () => void; editMember?: Member | null }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<any>({ role: '', name: '', email: '', position: '', birthdate: '', phone: '', projectId: null, isActive: true })

  useEffect(() => {
    if (editMember) setForm(editMember)
  }, [editMember])

  const handleSubmit = (e: any) => {
    e?.preventDefault()
    if (editMember) {
      db.updateMember(editMember.userId, form)
    } else {
      db.addMember(form)
    }
    onDone?.()
    setOpen(false)
    setForm({ role: '', name: '', email: '', position: '', birthdate: '', phone: '', projectId: null, isActive: true })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">{editMember ? 'Editar' : 'Nuevo Miembro'}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editMember ? 'Editar Miembro' : 'Crear Miembro'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-2">
          <div>
            <Label>Nombre</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <Label>Email</Label>
            <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <Label>Rol</Label>
            <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </div>
          <div>
            <Label>Posición</Label>
            <Input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
          </div>
          <div>
            <Label>Fecha de Nacimiento</Label>
            <Calendar value={form.birthdate} onChange={(v) => setForm({ ...form, birthdate: v })} />
          </div>
          <div>
            <Label>Teléfono</Label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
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
