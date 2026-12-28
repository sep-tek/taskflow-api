import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { readJson, writeJson } from '../src/utils/jsonFile.js';
import { VALID_STATUSES, VALID_PRIORITIES } from '../src/utils/taskHelpers.js';

// Resolve the project root (the folder that contains the cli/ directory).
const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);

// Task data file managed by the CLI.
const TASK_FILE = path.join(PROJECT_ROOT, 'data', 'tasks.json');

export { VALID_STATUSES, VALID_PRIORITIES };

export const DEFAULT_STATUS = 'todo';
export const DEFAULT_PRIORITY = 'medium';

/**
 * Create a new task object.
 *
 * @param {string} title - Task title.
 * @param {object} [options] - Optional overrides.
 * @param {string} [options.status] - Status (defaults to DEFAULT_STATUS).
 * @param {string} [options.priority] - Priority (defaults to DEFAULT_PRIORITY).
 * @returns {object} A new task object.
 */
export function createTask(title, options = {}) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error('Task title cannot be empty');
  }
  const status = options.status === undefined ? DEFAULT_STATUS : options.status;
  const priority = options.priority === undefined ? DEFAULT_PRIORITY : options.priority;

  if (!VALID_STATUSES.includes(status)) {
    throw new Error(
      `Invalid status "${status}". Valid statuses are: ${VALID_STATUSES.join(', ')}`
    );
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    throw new Error(
      `Invalid priority "${priority}". Valid priorities are: ${VALID_PRIORITIES.join(', ')}`
    );
  }

  return {
    id: randomUUID(),
    title: title.trim(),
    status,
    priority,
    createdAt: new Date().toISOString()
  };
}

/**
 * Read the stored tasks.
 *
 * When the tasks file does not exist yet, an empty task list is returned
 * so that the data can be initialized automatically.
 *
 * @returns {Promise<Array<object>>} List of task objects.
 */
export async function readTasks() {
  return readJson(TASK_FILE, []);
}

/**
 * List all saved tasks.
 *
 * @returns {Promise<Array<object>>} List of task objects.
 */
export async function listTasks() {
  return readTasks();
}

/**
 * Add a new task.
 *
 * @param {string} title - Task title.
 * @param {object} [options] - Optional task options (see createTask).
 * @returns {Promise<object>} The newly created task.
 */
export async function addTask(title, options = {}) {
  const task = createTask(title, options);
  const tasks = await readTasks();
  tasks.push(task);
  await writeJson(TASK_FILE, tasks);
  return task;
}

/**
 * Find the index of a task by id.
 *
 * @param {Array<object>} tasks - List of task objects.
 * @param {string} id - Task id.
 * @returns {number} Index of the task, or -1 when not found.
 */
function findTaskIndex(tasks, id) {
  return tasks.findIndex((task) => task.id === id);
}

/**
 * Get a task by id or throw a clear error if it does not exist.
 *
 * @param {string} id - Task id.
 * @returns {Promise<object>} The task.
 */
export async function getTask(id) {
  if (typeof id !== 'string' || id.trim() === '') {
    throw new Error('Task id is required');
  }
  const tasks = await readTasks();
  const task = tasks[findTaskIndex(tasks, id)];
  if (!task) {
    throw new Error(`Task with id "${id}" was not found`);
  }
  return task;
}

/**
 * Mark a task as done.
 *
 * @param {string} id - Task id.
 * @returns {Promise<object>} The updated task.
 */
export async function markTaskDone(id) {
  if (typeof id !== 'string' || id.trim() === '') {
    throw new Error('Task id is required');
  }
  const tasks = await readTasks();
  const index = findTaskIndex(tasks, id);
  if (index === -1) {
    throw new Error(`Task with id "${id}" was not found`);
  }
  const task = tasks[index];
  task.status = 'done';
  await writeJson(TASK_FILE, tasks);
  return task;
}

/**
 * Delete a task by id.
 *
 * @param {string} id - Task id.
 * @returns {Promise<object>} The deleted task.
 */
export async function deleteTask(id) {
  if (typeof id !== 'string' || id.trim() === '') {
    throw new Error('Task id is required');
  }
  const tasks = await readTasks();
  const index = findTaskIndex(tasks, id);
  if (index === -1) {
    throw new Error(`Task with id "${id}" was not found`);
  }
  const deleted = tasks.splice(index, 1)[0];
  await writeJson(TASK_FILE, tasks);
  return deleted;
}
