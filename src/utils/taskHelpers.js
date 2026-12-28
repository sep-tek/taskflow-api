const VALID_STATUSES = ['todo', 'in-progress', 'done'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

/**
 * Filter tasks by status.
 *
 * @param {Array<object>} tasks - List of task objects.
 * @param {string} status - Status to filter by (e.g. "todo", "in-progress", "done").
 * @returns {Array<object>} A new array containing only the tasks with the given status.
 */
export function filterByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}

/**
 * Sort tasks by creation date (oldest first).
 *
 * The input array is not modified; a new sorted array is returned.
 *
 * @param {Array<object>} tasks - List of task objects.
 * @returns {Array<object>} A new array sorted by createdAt.
 */
export function sortByDate(tasks) {
  return [...tasks].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

/**
 * Count tasks per status.
 *
 * The returned object always contains all valid statuses, even if the count is zero.
 *
 * @param {Array<object>} tasks - List of task objects.
 * @returns {{todo: number, 'in-progress': number, done: number}} Counts per status.
 */
export function countByStatus(tasks) {
  const counts = { todo: 0, 'in-progress': 0, done: 0 };
  for (const task of tasks) {
    if (Object.prototype.hasOwnProperty.call(counts, task.status)) {
      counts[task.status] += 1;
    }
  }
  return counts;
}

/**
 * Return a page of tasks.
 *
 * @param {Array<object>} tasks - List of task objects.
 * @param {number} [page=1] - Page number (1-based).
 * @param {number} [pageSize=10] - Number of tasks per page.
 * @returns {Array<object>} A new array containing at most pageSize tasks of the given page.
 */
export function paginate(tasks, page = 1, pageSize = 10) {
  const currentPage = Math.max(1, Math.floor(page) || 1);
  const size = Math.max(1, Math.floor(pageSize) || 10);
  const start = (currentPage - 1) * size;
  return tasks.slice(start, start + size);
}

export { VALID_STATUSES, VALID_PRIORITIES };
