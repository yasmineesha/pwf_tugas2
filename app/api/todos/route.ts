import { NextRequest, NextResponse } from 'next/server';
import { getTasks } from '@/lib/tasks';
import { todoService } from '@/services/todoService';
import { ApiResponse } from '@/types/api-todo';

export async function GET(request: NextRequest) {
    const startTime = Date.now();
    const searchParams = request.nextUrl.searchParams;
    const limitParam = searchParams.get('limit');
    const skipParam = searchParams.get('skip');

    const limit = limitParam ? parseInt(limitParam, 10) : 10;
    const skip = skipParam ? parseInt(skipParam, 10) : 0;

    try {
        const result = await getTasks({ limit, skip });
        const latencyMs = Date.now() - startTime;

        // PERBAIKAN: Ubah 'responPayLload' menjadi 'responsePayload'
        const responsePayload: ApiResponse = {
            success: true,
            message: 'Koneksi ke DummyJSON API berhasil! Data berhasil diambil.',
            count: result.tasks.length,
            timestamp: new Date().toISOString(),
            data: {
                tasks: result.tasks,
                total: result.total,
                limit: result.limit,
                skip: result.skip,
                latency: `${latencyMs}ms`,
                sourceEndpoint: 'https://dummyjson.com/todos',
                timestamp: new Date().toISOString(),
            },
        };

        return NextResponse.json(responsePayload, { status: 200 });
    } catch (error) {
        console.error('Error in GET /api/todos:', error);
        
        const errorResponse: ApiResponse = {
            success: false,
            message: 'Gagal terhubung ke DummyJSON API.',
            error: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date().toISOString(),
            data: {
                latency: `${Date.now() - startTime}ms`,
            },
        };

        return NextResponse.json(errorResponse, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title, userId = 1 } = body;

        if (!title || title.trim() === '') {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Judul tugas tidak boleh kosong',
                },
                { status: 400 }
            );
        }

        // PERBAIKAN: todoService.createTodo mungkin membutuhkan parameter yang berbeda
        // Sesuaikan dengan implementasi todoService Anda
        const newTodo = await todoService.createTodo({
            todo: title,
            completed: false,
            userId: userId,
        });

        return NextResponse.json(
            {
                success: true,
                message: 'Tugas berhasil ditambahkan',
                data: newTodo,
                timestamp: new Date().toISOString(),
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: 'Gagal membuat todo di DummyJSON API',
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
            },
            { status: 500 }
        );
    }
}