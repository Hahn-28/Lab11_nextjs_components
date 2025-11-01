"use client"

import { TaskForm } from "@/components/TaskForm"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Pagination } from "@/components/ui/pagination"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { db, Task } from "@/lib/db"
import { useEffect, useState } from "react"

const statusVariant = (status: string) => {
  switch (status) {
    case "Completado":
      return "default"
    case "En progreso":
      return "secondary"
    case "Pendiente":
      return "outline"
    default:
      return "outline"
  }
}

const priorityVariant = (priority: string) => {
  switch (priority) {
    case "Urgente":
      return "destructive"
    case "Alta":
      return "default"
    case "Media":
      return "secondary"
    case "Baja":
      return "outline"
    default:
      return "outline"
  }
}

export function TasksTable() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(() => db.getSettings().itemsPerPage ?? 3)

  useEffect(() => {
    setTasks(db.getTasks())
    // subscribe to settings changes
    const unsub = db.onSettingsChange(() => {
      const s = db.getSettings()
      setPageSize(s.itemsPerPage ?? 3)
      // ensure page is within bounds after change
      const pages = Math.max(1, Math.ceil(db.getTasks().length / (s.itemsPerPage ?? 3)))
      setPage((p) => Math.min(p, pages))
    })
    return unsub
  }, [])

  const totalPages = Math.max(1, Math.ceil(tasks.length / pageSize))
  const start = (page - 1) * pageSize
  const pageItems = tasks.slice(start, start + pageSize)

  const handleDelete = (id: number) => {
    db.deleteTask(id)
    setTasks(db.getTasks())
  }

  const refresh = () => setTasks(db.getTasks())

  return (
    <div className="rounded-md border">
      <div className="p-4 flex justify-end">
        <TaskForm onDone={refresh} />
      </div>
      <Table>
        <TableCaption>Lista de todas las tareas del proyecto</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox />
            </TableHead>
            <TableHead>Tarea</TableHead>
            <TableHead>Proyecto</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Prioridad</TableHead>
            <TableHead>Asignado a</TableHead>
            <TableHead>Fecha límite</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageItems.map((task) => (
            <TableRow key={task.id}>
              <TableCell>
                <Checkbox />
              </TableCell>
              <TableCell className="font-medium">{task.description}</TableCell>
              <TableCell>{db.getProjects().find(p => p.id === task.projectId)?.name ?? '-'}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(task.status)}>{task.status}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={priorityVariant(task.priority)}>{task.priority}</Badge>
              </TableCell>
              <TableCell>{db.getMembers().find(m => m.userId === task.userId)?.name ?? '-'}</TableCell>
              <TableCell>{task.dateline}</TableCell>
              <TableCell className="text-right">
                <TaskForm editTask={task} onDone={refresh} />
                <Button variant="destructive" size="sm" onClick={() => handleDelete(task.id)}>Eliminar</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="p-4 flex justify-end">
        <Pagination page={page} totalPages={totalPages} onChange={(p) => setPage(p)} />
      </div>
    </div>
  )
}
