'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, LogOut } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input } from '@pending-os/ui';
import type { TaskDto, UserDto } from '@pending-os/types';
import { api, tokenStore } from '@/lib/api';

const STATUS_NEXT: Record<TaskDto['status'], TaskDto['status']> = {
  PENDING: 'IN_PROGRESS',
  IN_PROGRESS: 'DONE',
  DONE: 'PENDING',
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserDto | null>(null);
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [me, list] = await Promise.all([api.me(), api.listTasks()]);
      setUser(me);
      setTasks(list);
    } catch {
      tokenStore.clear();
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    if (!tokenStore.get()) {
      router.push('/login');
      return;
    }
    void load();
  }, [load, router]);

  async function addTask() {
    if (!title.trim()) return;
    try {
      const task = await api.createTask({ title });
      setTasks((t) => [task, ...t]);
      setTitle('');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function cycleStatus(task: TaskDto) {
    const updated = await api.updateTask(task.id, { status: STATUS_NEXT[task.status] });
    setTasks((t) => t.map((x) => (x.id === task.id ? updated : x)));
  }

  async function removeTask(id: string) {
    await api.deleteTask(id);
    setTasks((t) => t.filter((x) => x.id !== id));
  }

  function logout() {
    tokenStore.clear();
    router.push('/login');
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          {user && <p className="text-sm text-muted-foreground">{user.email}</p>}
        </div>
        <Button variant="outline" size="sm" onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" /> Logout
        </Button>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>New task</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <Button onClick={addTask}>Add</Button>
        </CardContent>
      </Card>

      {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

      <div className="space-y-2">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{task.title}</p>
                {task.description && (
                  <p className="text-sm text-muted-foreground">{task.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => cycleStatus(task)}>
                  {task.status}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => removeTask(task.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {tasks.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">No tasks yet. Add one above.</p>
        )}
      </div>
    </main>
  );
}
