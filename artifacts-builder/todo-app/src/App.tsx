import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Trash2, Plus } from 'lucide-react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '测试algorithmic-art skill', completed: true },
    { id: 2, text: '测试canvas-design skill', completed: true },
    { id: 3, text: '测试frontend-design skill', completed: true },
    { id: 4, text: '测试artifacts-builder skill', completed: false },
  ])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const completedCount = todos.filter(t => t.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-xl border-slate-200">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-3xl font-light tracking-tight">待办清单</CardTitle>
            <p className="text-sm text-slate-500">
              已完成 {completedCount} / {totalCount} 项任务
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* 添加新任务 */}
            <div className="flex gap-2">
              <Input
                placeholder="添加新任务..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                className="flex-1"
              />
              <Button onClick={addTodo} size="icon" className="bg-orange-500 hover:bg-orange-600">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* 任务列表 */}
            <div className="space-y-2 mt-6">
              {todos.length === 0 ? (
                <p className="text-center text-slate-400 py-8">暂无任务，添加一个试试吧！</p>
              ) : (
                todos.map(todo => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all hover:shadow-md ${
                      todo.completed
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className="data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                    />
                    <span
                      className={`flex-1 ${
                        todo.completed
                          ? 'line-through text-slate-400'
                          : 'text-slate-700'
                      }`}
                    >
                      {todo.text}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteTodo(todo.id)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* 底部标记 */}
        <p className="text-center text-xs text-slate-400 mt-6">
          由 artifacts-builder skill 生成 · 2025-01-19
        </p>
      </div>
    </div>
  )
}

export default App
