import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  ClipboardList,
  Clock3,
  LayoutDashboard,
  ListTodo,
  LoaderCircle,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { getErrorMessage, getStats } from '../services/taskService';

const initialStats = { total: 0, pending: 0, inProgress: 0, completed: 0 };
const statusNames = {
  PENDING: 'To do',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
};

const formatDate = (value) => {
  if (!value) return 'No due date';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' })
    .format(Date.parse(value));
};

const dateForInput = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');

export default function Dashboard() {
  const [today] = useState(() => new Date());
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [modalTask, setModalTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState(initialStats);
  const [statsError, setStatsError] = useState('');
  const [statsRevision, setStatsRevision] = useState(0);
  const [toast, setToast] = useState(null);

  const filters = useMemo(() => ({
    page,
    limit: 8,
    search: search.trim(),
    status: statusFilter,
    priority: priorityFilter,
    sort,
  }), [page, search, statusFilter, priorityFilter, sort]);
  const { tasks, meta, loading, error, refresh, add, edit, changeStatus, remove } = useTasks(filters);

  useEffect(() => {
    let active = true;
    getStats()
      .then((result) => {
        if (active) {
          setStats(result);
          setStatsError('');
        }
      })
      .catch((requestError) => {
        if (active) setStatsError(getErrorMessage(requestError));
      });
    return () => {
      active = false;
    };
  }, [statsRevision]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = (message, kind = 'success') => setToast({ message, kind });
  const closeModal = () => {
    setShowModal(false);
    setModalTask(null);
  };
  const openNewTask = () => {
    setModalTask(null);
    setShowModal(true);
  };
  const openEditTask = (task) => {
    setModalTask(task);
    setShowModal(true);
  };
  const afterMutation = async (message) => {
    setStatsRevision((value) => value + 1);
    notify(message);
  };

  const handleSave = async (values) => {
    if (modalTask) {
      await edit(modalTask._id, values);
      await afterMutation('Task updated');
    } else {
      await add(values);
      setPage(1);
      await afterMutation('Task created');
    }
    closeModal();
  };

  const handleStatusChange = async (task, status) => {
    try {
      await changeStatus(task._id, status);
      await afterMutation(`Moved to ${statusNames[status].toLowerCase()}`);
    } catch (requestError) {
      notify(getErrorMessage(requestError), 'error');
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try {
      await remove(task._id);
      if (tasks.length === 1 && page > 1) setPage((value) => value - 1);
      await afterMutation('Task deleted');
    } catch (requestError) {
      notify(getErrorMessage(requestError), 'error');
    }
  };

  const handleRetry = () => {
    refresh();
    setStatsRevision((value) => value + 1);
  };

  const selectStatusFilter = (status) => {
    setStatusFilter(status);
    setPage(1);
    document.getElementById('tasks')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="TaskFlow home">
          <span className="brand-mark"><CheckCheck size={20} strokeWidth={2.5} /></span>
          <span>taskflow<span className="brand-period">.</span></span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="side-link active" href="#overview">
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </a>
          <a className="side-link" href="#tasks">
            <ListTodo size={18} />
            <span>My tasks</span>
            <span className="nav-count">{stats.total}</span>
          </a>
          <button className="side-link side-button" type="button" onClick={() => selectStatusFilter('COMPLETED')}>
            <Check size={18} />
            <span>Completed</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="focus-card">
            <span className="focus-icon"><Sparkles size={16} /></span>
            <p className="focus-title">Make room to focus</p>
            <p className="focus-copy">A little progress each day adds up to big results.</p>
            <button type="button" className="focus-link" onClick={() => selectStatusFilter('PENDING')}>
              See what’s next <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="profile">
            <div className="avatar">TF</div>
            <div className="profile-copy">
              <strong>My workspace</strong>
              <span>Personal plan</span>
            </div>
            <span className="profile-dot" aria-label="Workspace active" />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
          <button className="button button-primary top-add" type="button" onClick={openNewTask}>
            <Plus size={17} /> New task
          </button>
        </header>

        <div className="page-content">
          <section className="welcome-row" id="overview">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL WORKSPACE</div>
              <h1>Good things take <span>one task at a time.</span></h1>
              <p className="welcome-subtitle">A clear mind starts with a clear plan. Here’s where you stand today.</p>
            </div>
            <div className="date-chip"><CalendarDays size={16} /> {new Intl.DateTimeFormat('en', { weekday: 'short', month: 'long', day: 'numeric' }).format(today)}</div>
          </section>

          <section className="stats-grid" aria-label="Task summary">
            <StatCard label="Total tasks" value={stats.total} icon={<ClipboardList size={18} />} tone="violet" caption="In your workspace" />
            <StatCard label="To do" value={stats.pending} icon={<Circle size={18} />} tone="amber" caption="Ready when you are" />
            <StatCard label="In progress" value={stats.inProgress} icon={<Clock3 size={18} />} tone="blue" caption="Currently underway" />
            <StatCard label="Completed" value={stats.completed} icon={<CheckCheck size={18} />} tone="green" caption="Nicely done" />
          </section>

          {statsError && <p className="inline-error" role="alert">Couldn’t load dashboard statistics: {statsError}</p>}

          <section className="tasks-section" id="tasks">
            <div className="section-heading">
              <div>
                <div className="section-kicker">YOUR WORK, ORGANIZED</div>
                <h2>Tasks <span className="task-total">{meta.total}</span></h2>
              </div>
              <button className="button button-primary desktop-add" type="button" onClick={openNewTask}>
                <Plus size={17} /> Add task
              </button>
            </div>

            <div className="toolbar">
              <label className="search-box">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  aria-label="Search tasks by title or description"
                />
                {search && <button className="clear-search" type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}
              </label>
              <div className="filters-group">
                <label className="select-control">
                  <SlidersHorizontal size={15} />
                  <select aria-label="Filter by status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}>
                    <option value="">All statuses</option>
                    <option value="PENDING">To do</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
                <label className="select-control priority-filter">
                  <select aria-label="Filter by priority" value={priorityFilter} onChange={(event) => { setPriorityFilter(event.target.value); setPage(1); }}>
                    <option value="">All priorities</option>
                    <option value="HIGH">High priority</option>
                    <option value="MEDIUM">Medium priority</option>
                    <option value="LOW">Low priority</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
                <label className="select-control sort-control">
                  <ArrowDownWideNarrow size={15} />
                  <select aria-label="Sort tasks" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
                    <option value="-createdAt">Newest first</option>
                    <option value="createdAt">Oldest first</option>
                    <option value="dueDate">Due date: soonest</option>
                    <option value="-dueDate">Due date: latest</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
              </div>
            </div>

            {error ? (
              <div className="state-card error-state" role="alert">
                <div className="state-icon"><X size={20} /></div>
                <h3>We couldn’t load your tasks</h3>
                <p>{getErrorMessage(error)}</p>
                <button className="button button-secondary" type="button" onClick={handleRetry}>Try again</button>
              </div>
            ) : loading ? (
              <div className="state-card loading-state" role="status"><LoaderCircle className="spin" size={24} /><span>Loading your tasks…</span></div>
            ) : tasks.length === 0 ? (
              <div className="state-card empty-state">
                <div className="empty-illustration"><ListTodo size={27} /></div>
                <h3>{stats.total === 0 ? 'A fresh start.' : 'No tasks found.'}</h3>
                <p>{stats.total === 0 ? 'Your task list is clear. Add a task to get things moving.' : 'Try changing your search or filters to find what you need.'}</p>
                {stats.total === 0
                  ? <button className="button button-primary" type="button" onClick={openNewTask}><Plus size={16} /> Create your first task</button>
                  : <button className="button button-secondary" type="button" onClick={() => { setSearch(''); setStatusFilter(''); setPriorityFilter(''); setPage(1); }}>Clear filters</button>}
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    today={today.getTime()}
                    onEdit={() => openEditTask(task)}
                    onDelete={() => handleDelete(task)}
                    onStatusChange={(status) => handleStatusChange(task, status)}
                  />
                ))}
              </div>
            )}

            {!error && meta.total > 0 && (
              <div className="pagination">
                <span>Showing <strong>{(page - 1) * meta.limit + 1}–{Math.min(page * meta.limit, meta.total)}</strong> of <strong>{meta.total}</strong> tasks</span>
                <div className="pagination-controls">
                  <button type="button" className="page-button" aria-label="Previous page" disabled={page <= 1 || loading} onClick={() => setPage((value) => value - 1)}><ChevronLeft size={17} /></button>
                  <span className="page-number">{page} <span>/</span> {Math.max(meta.pages, 1)}</span>
                  <button type="button" className="page-button" aria-label="Next page" disabled={page >= meta.pages || loading} onClick={() => setPage((value) => value + 1)}><ChevronRight size={17} /></button>
                </div>
              </div>
            )}
          </section>
          <footer className="page-footer"><span>TaskFlow</span> <span>Small steps. Meaningful progress.</span></footer>
        </div>
      </main>

      {showModal && <TaskModal task={modalTask} onClose={closeModal} onSave={handleSave} />}
      {toast && <div className={`toast toast-${toast.kind}`} role={toast.kind === 'error' ? 'alert' : 'status'}>{toast.kind === 'success' ? <Check size={17} /> : <X size={17} />}{toast.message}</div>}
    </div>
  );
}

function StatCard({ label, value, icon, tone, caption }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-caption">{caption}</div>
    </article>
  );
}

function TaskCard({ task, today, onEdit, onDelete, onStatusChange }) {
  return (
    <article className={`task-card ${task.status === 'COMPLETED' ? 'task-completed' : ''}`}>
      <div className={`task-check ${task.status === 'COMPLETED' ? 'checked' : ''}`} aria-hidden="true">
        {task.status === 'COMPLETED' && <Check size={14} />}
      </div>
      <div className="task-main">
        <button className="task-title" type="button" onClick={onEdit}>{task.title}</button>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-badge priority-${task.priority.toLowerCase()}`}><span />{task.priority.charAt(0) + task.priority.slice(1).toLowerCase()}</span>
          <span className="meta-divider" />
          <span className={`due-date ${task.dueDate && Date.parse(task.dueDate) < today && task.status !== 'COMPLETED' ? 'overdue' : ''}`}>
            <CalendarDays size={14} /> {formatDate(task.dueDate)}
          </span>
        </div>
      </div>
      <label className="task-status">
        <span className="sr-only">Status for {task.title}</span>
        <select value={task.status} onChange={(event) => onStatusChange(event.target.value)} aria-label={`Update status for ${task.title}`}>
          <option value="PENDING">To do</option>
          <option value="IN_PROGRESS">In progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
        <ChevronDown size={13} />
      </label>
      <div className="task-actions">
        <button type="button" className="icon-button" aria-label={`Edit ${task.title}`} onClick={onEdit}>Edit</button>
        <button type="button" className="icon-button delete-action" aria-label={`Delete ${task.title}`} onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}

function TaskModal({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState(task?.status || 'PENDING');
  const [priority, setPriority] = useState(task?.priority || 'MEDIUM');
  const [dueDate, setDueDate] = useState(dateForInput(task?.dueDate));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave({ title: title.trim(), description: description.trim(), status, priority, dueDate: dueDate || null });
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div><span className="modal-kicker">{task ? 'KEEP IT MOVING' : 'MAKE A LITTLE PROGRESS'}</span><h2 id="modal-title">{task ? 'Edit task' : 'Create a task'}</h2></div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog" disabled={saving}><X size={19} /></button>
        </div>
        <form onSubmit={submit}>
          <label className="form-field">
            <span>Task name <span className="required">*</span></span>
            <input autoFocus required maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" />
            <small>{title.length}/100 characters</small>
          </label>
          <label className="form-field">
            <span>Description <span className="optional">(optional)</span></span>
            <textarea rows={3} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add a few details to help you get started…" />
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Status</span>
              <select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="PENDING">To do</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </label>
            <label className="form-field">
              <span>Priority</span>
              <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </label>
          </div>
          <label className="form-field">
            <span>Due date <span className="optional">(optional)</span></span>
            <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={saving || !title.trim()}>
              {saving ? <><LoaderCircle className="spin" size={16} /> Saving…</> : <><Plus size={16} /> {task ? 'Save changes' : 'Create task'}</>}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
