import { useTasks } from '../hooks/useTasks';

export const useSearch = () => {
  const { tasks, loading } = useTasks();

  const search = (query) => {
    // This is a placeholder for search functionality
    // In a full implementation, query would filter tasks by title or description.
    return tasks.filter(task => task.title.toLowerCase().includes(query.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(query.toLowerCase())));
  };

  return { search, loading };
};