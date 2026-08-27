import React from 'react';
import { getTodoDetail } from'@/lib/todos';
import TaskNotFound from './components/TaskNotFound';
import TaskDetailCard from './components/TaskDetailCrad';

type DetailPageProps = {
  params: {
    id: string;
  };
};


export default async function TodoDetailPage ({ params }: DetailPageProps) {
  const { id } = await params;
  const todo = await getTodoDetail(id);

  if (!todo) {
    return <TaskNotFound id = {id}/>;
  }

  return <TaskDetailCard todo={todo} />;
}