'use client';

import { gql } from '@apollo/client';
import { useQuery, useMutation } from '@apollo/client/react';
import { useState } from 'react';

// --------------------
// Types
// --------------------
type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type GetTodosResponse = {
  todos: Todo[];
};

type CreateTodoResponse = {
  createTodo: Todo;
};

type UpdateTodoResponse = {
  updateTodo: Todo;
};

type DeleteTodoResponse = {
  deleteTodo: {
    id: number;
  };
};

// --------------------
// GraphQL
// --------------------
const GET_TODOS = gql`
  query {
    todos {
      id
      title
      completed
    }
  }
`;

const CREATE_TODO = gql`
  mutation ($title: String!) {
    createTodo(input: { title: $title }) {
      id
      title
      completed
    }
  }
`;

const UPDATE_TODO = gql`
  mutation ($id: Int!, $completed: Boolean!) {
    updateTodo(input: { id: $id, completed: $completed }) {
      id
      completed
    }
  }
`;

const DELETE_TODO = gql`
  mutation ($id: Int!) {
    deleteTodo(id: $id) {
      id
    }
  }
`;

// --------------------
// Component
// --------------------
export default function Home() {
  const { data, loading } = useQuery<GetTodosResponse>(GET_TODOS);

  const [createTodo] = useMutation<CreateTodoResponse>(CREATE_TODO);
  const [updateTodo] = useMutation<UpdateTodoResponse>(UPDATE_TODO);
  const [deleteTodo] = useMutation<DeleteTodoResponse>(DELETE_TODO);

  const [title, setTitle] = useState('');

  // --------------------
  // Actions
  // --------------------
  const handleAdd = async () => {
    if (!title.trim()) return;

    await createTodo({ variables: { title } });
    setTitle('');
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    await updateTodo({
      variables: { id, completed: !completed },
    });
  };

  const removeTodo = async (id: number) => {
    await deleteTodo({
      variables: { id },
    });
  };

  // --------------------
  // UI
  // --------------------
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">
          📝 Todo App
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border rounded-lg px-3 py-2"
            placeholder="Enter a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
            }}
          />
          <button
            onClick={handleAdd}
            disabled={!title.trim()}
            className="bg-black text-white px-4 rounded-lg disabled:opacity-50"
          >
            Add
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500">Loading...</p>
        )}

        {/* List */}
        <ul className="space-y-2">
          {data?.todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between border rounded-lg px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    toggleTodo(todo.id, todo.completed)
                  }
                />
                <span
                  className={`${
                    todo.completed
                      ? 'line-through text-gray-400'
                      : ''
                  }`}
                >
                  {todo.title}
                </span>
              </div>

              <button
                onClick={() => removeTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {!loading && data?.todos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No tasks yet 👀
          </p>
        )}
      </div>
    </div>
  );
}