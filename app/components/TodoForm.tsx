'use client';

import React from "react";
import { Input} from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";

type TodoFormProps = {
    onAddTodo: (title: string) => void;
}; 

export default function TodoForm({ onAddTodo }: TodoFormProps) {
    const [title, setTitle] = React.useState('');

    const handleSUbmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedTitle = title.trim();
        if (!trimmedTitle) return;
        onAddTodo(trimmedTitle);
        setTitle('');
    };

    return (
        <div className="mb-6 bg-white p-4 rounded-xl border border-gray-70"> 
            <form onSubmit={handleSUbmit} className="flex gap-2">
                <Input
                    type="text"
                    placeholder="Tambahkan tugas baru..."
                    className="flex-1 bg-white" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    variantSize="md"
                />
                <Button
                    type="submit"
                    disabled={!title.trim()}
                    variant="default"
                    size="md"
                >
                    Tambah
                </Button>
            </form>
        </div>
    );
}