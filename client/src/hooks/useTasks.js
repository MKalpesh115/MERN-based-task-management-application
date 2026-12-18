import { useCallback, useEffect, useState } from 'react';
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateStatus,
  updateTask,
} from '../services/taskService';

const emptyMeta = { page: 1, limit: 10, total: 0, pages: 0 };

export const useTasks = (filters) => {
  const [result, setResult] = useState({
    filtersKey: '',
    revision: -1,
    tasks: [],
    meta: emptyMeta,
    error: null,
  });
  const [revision, setRevision] = useState(0);
  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    let active = true;

    fetchTasks(filters)
      .then((result) => {
        if (active) {
          setResult({
            filtersKey,
            revision,
            tasks: result.data,
            meta: result.meta,
            error: null,
          });
        }
      })
      .catch((requestError) => {
        if (active) {
          setResult({
            filtersKey,
            revision,
            tasks: [],
            meta: emptyMeta,
            error: requestError,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [filters, filtersKey, revision]);

  const refresh = useCallback(() => setRevision((value) => value + 1), []);
  const settled = result.filtersKey === filtersKey && result.revision === revision;

  const add = async (task) => {
    const created = await createTask(task);
    refresh();
    return created;
  };

  const edit = async (id, updates) => {
    const updated = await updateTask(id, updates);
    refresh();
    return updated;
  };

  const changeStatus = async (id, status) => {
    const updated = await updateStatus(id, status);
    refresh();
    return updated;
  };

  const remove = async (id) => {
    const result = await deleteTask(id);
    refresh();
    return result;
  };

  return {
    tasks: result.tasks,
    meta: result.meta,
    loading: !settled,
    error: settled ? result.error : null,
    refresh,
    add,
    edit,
    changeStatus,
    remove,
  };
};
