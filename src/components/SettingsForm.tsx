"use client"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { db } from '@/lib/db'
import { useEffect, useState } from 'react'

export function SettingsForm() {
  const [settings, setSettings] = useState(() => db.getSettings())

  useEffect(() => {
    setSettings(db.getSettings())
  }, [])

  const handleSave = () => {
    db.updateSettings(settings)
    // apply theme immediately if provided
    if (settings.theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferencias</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <div>
            <Label>Tema</Label>
            <select value={settings.theme} onChange={(e) => setSettings({ ...settings, theme: e.target.value })} className="w-full p-2 border rounded-md bg-transparent border-input text-foreground">
              <option value="dark">Oscuro</option>
              <option value="light">Claro</option>
            </select>
          </div>

          <div>
            <Label>Notificaciones</Label>
            <select value={settings.notifications ? 'on' : 'off'} onChange={(e) => setSettings({ ...settings, notifications: e.target.value === 'on' })} className="w-full p-2 border rounded-md bg-transparent border-input text-foreground">
              <option value="on">Activadas</option>
              <option value="off">Desactivadas</option>
            </select>
          </div>

          <div>
            <Label>Items por página</Label>
            <Input type="number" value={settings.itemsPerPage} onChange={(e) => setSettings({ ...settings, itemsPerPage: Number(e.target.value) })} />
          </div>

          <div className="flex justify-end mt-2">
            <Button onClick={handleSave}>Guardar</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
