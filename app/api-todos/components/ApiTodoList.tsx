'use client';

import React, { useState } from 'react';
import { TaskItem } from '@/types/api-todo';
import { todoService } from '@/services/todoService';
import { Badge } from '@/app/components/ui/badge';

// Definisikan Props dan Inisialisasi State Lokal
interface ApiTodoListProps {
    initialTasks: TaskItem[];
}

export default function ApiTodoList({ initialTasks }: ApiTodoListProps) {
    const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);

    // Implementasi Logika Optimistic Update
    const handleToggleTask = async (id: number, currentCompleted: boolean) => {
        const targetStatus = !currentCompleted;

        // 1. Optimistic Update di State Lokal
        setTasks((prev) =>
            prev.map((t) => ({
                ...t,
                completed: t.id === id ? targetStatus : t.completed
            }))
        );

        // 2. Simulasi Update ke DummyJSON via todoService
        try {
            await todoService.updateTodoStatus(id, targetStatus);
        } catch (err) {
            console.warn('Simulasi update ke API DummyJSON gagal (fallback state):', err);
            // Rollback jika gagal
            setTasks((prev) =>
                prev.map((t) => ({
                    ...t,
                    completed: t.id === id ? currentCompleted : t.completed
                }))
            );
        }
    };

    // Render Header dan Penanganan Data Kosong (Empty State)
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-dark-70">Daftar Tugas</h2>
                <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                    {tasks.length} item
                </span>
            </div>

            <div className="space-y-3">
                {tasks.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                        <p className="text-gray-500 text-sm">Tidak ada tugas.</p>
                    </div>
                ) : (
                    // Render Daftar Tugas dengan Styling Dinamis
                    tasks.map((task) => (
                        <div
                            key={task.id}
                            onClick={() => handleToggleTask(task.id, task.completed)}
                            className={`group flex items-start sm:items-center justify-between p-4 rounded-xl border transition-all cursor-pointer select-none ${
                                task.completed 
                                    ? 'bg-green-50/20 border-green-200 hover:border-green-400' 
                                    : 'bg-white border-gray-100 hover:border-blue-400/40'
                            }`}
                        >
                            <div className="flex items-start sm:items-center gap-3.5 flex-1 pr-2">
                                {/* Simple Checkbox */}
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    readOnly
                                    className="mt-0.5 sm:mt-0 h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
                                />

                                {/* Title */}
                                <div>
                                    <p
                                        className={`text-sm md:text-base font-medium leading-relaxed transition-all ${
                                            task.completed
                                                ? 'line-through text-gray-400'
                                                : 'text-dark-70 group-hover:text-blue-700'
                                        }`}
                                    >
                                        {task.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400 sm:hidden mt-1">
                                        ID #{task.id} • User #{task.userId}
                                    </p>
                                </div>
                            </div>

                            {/* Badges on right (desktop) - Kontras, Tanpa Abu-abu */}
                            <div className="hidden sm:flex items-center gap-2 shrink-0">
                                <Badge variant="purple" size="default">
                                    ID: #{task.id}
                                </Badge>
                                <Badge variant="blue" size="default">
                                    User: {task.userId}
                                </Badge>
                                <Badge
                                    variant={task.completed ? 'green' : 'yellow'}
                                    size="default"
                                >
                                    {task.completed ? 'Selesai' : 'Pending'}
                                </Badge>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}