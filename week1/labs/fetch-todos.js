
const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

async function fetchTodos() {
  try {
    console.log('Fetching todos from JSONPlaceholder...\n');

    const response = await fetch(API_URL);

    // Check whether the request was successful
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // Convert the response into JavaScript data
    const todos = await response.json();

    console.log('Successfully fetched todos!\n');

    // Display each todo
    todos.forEach((todo) => {
      console.log(`ID: ${todo.id}`);
      console.log(`Title: ${todo.title}`);
      console.log(`Completed: ${todo.completed}`);
      console.log('-------------------------');
    });

  } catch (error) {
    console.error('Failed to fetch todos:', error.message);
  }
}

fetchTodos();
