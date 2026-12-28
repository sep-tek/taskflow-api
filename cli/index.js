import {
  addTask,
  listTasks,
  markTaskDone,
  deleteTask,
  VALID_STATUSES
} from './taskStore.js';
import {
  filterByStatus,
  sortByDate,
  countByStatus,
  paginate
} from '../src/utils/taskHelpers.js';

const USAGE = `Usage: npm run cli -- <command> [options]

Commands:
  add <title>    Add a new task. Example: npm run cli -- add "Write report"
  list           List saved tasks. Optional: list --status <status>
  done <id>     Mark a task as done.
  delete <id>   Delete a task by id.

Options for list:
  --status <status>   Only show tasks with the given status.

Examples:
  npm run cli -- add "Write report"
  npm run cli -- list
  npm run cli -- done <id>
  npm run cli -- delete <id>`;

// Exit with an error message and status code 1.
function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

// Print usage instructions and exit with status code 1.
function showUsage() {
  console.error(USAGE);
  process.exit(1);
}

// Print a single task in a readable format.
function printTask(task) {
  console.log(`- [${task.id}] ${task.title}`);
  console.log(`    status: ${task.status}`);
  console.log(`    priority: ${task.priority}`);
  console.log(`    created: ${task.createdAt}`);
}

// Handle the "add" command.
async function handleAdd(args) {
  const title = args.join(' ').trim();
  if (title === '') {
    fail('Task title cannot be empty');
  }
  const task = await addTask(title);
  console.log(`Task added: ${task.id}`);
  console.log(`  Title: ${task.title}`);
  console.log(`  Status: ${task.status}`);
  console.log(`  Priority: ${task.priority}`);
  console.log(`  Created: ${task.createdAt}`);
}

// Handle the "list" command.
async function handleList(args) {
  // Optional "--status <status>" filter.
  let status;
  if (args.includes('--status')) {
    const statusIndex = args.indexOf('--status');
    status = args[statusIndex + 1];
    if (status === undefined) {
      fail('--status requires a value (e.g. --status done)');
    }
    if (!VALID_STATUSES.includes(status)) {
      fail(`Invalid status "${status}". Valid statuses are: ${VALID_STATUSES.join(', ')}`);
    }
  }

  // Load tasks, sort them by creation date, and optionally filter them.
  const allTasks = await listTasks();
  const sortedTasks = sortByDate(allTasks);
  const tasks = status === undefined ? sortedTasks : filterByStatus(sortedTasks, status);

  // Show overall status counts.
  const counts = countByStatus(sortedTasks);

  // Paginate the (possibly filtered) list.
  const pageSize = 10;
  const page = 1;
  const pagedTasks = paginate(tasks, page, pageSize);

  console.log('Task list');
  console.log(`Total tasks: ${tasks.length}`);
  console.log(`todo: ${counts.todo}, in-progress: ${counts['in-progress']}, done: ${counts.done}`);
  if (pagedTasks.length === 0) {
    console.log('No tasks found.');
  }
  for (const task of pagedTasks) {
    printTask(task);
  }
}

// Handle the "done" command.
async function handleDone(args) {
  const id = args[0];
  if (!id) {
    fail('done requires a task id');
  }
  const task = await markTaskDone(id);
  console.log(`Task marked as done: ${task.id} - ${task.title}`);
}

// Handle the "delete" command.
async function handleDelete(args) {
  const id = args[0];
  if (!id) {
    fail('delete requires a task id');
  }
  const task = await deleteTask(id);
  console.log(`Task deleted: ${task.id} - ${task.title}`);
}

// Parse the command line and run the matching handler.
async function run() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (command === undefined) {
    showUsage();
  }

  switch (command) {
    case 'add':
      return handleAdd(args.slice(1));
    case 'list':
      return handleList(args.slice(1));
    case 'done':
      return handleDone(args.slice(1));
    case 'delete':
      return handleDelete(args.slice(1));
    default:
      showUsage();
  }
}

run().catch((error) => {
  const message = error && error.message ? error.message : String(error);
  console.error(`Error: ${message}`);
  process.exit(1);
});
