
// API endpoint for json-server
const API_URL = 'http://localhost:3000/items';

// Get references to DOM elements
const itemForm = document.getElementById('itemForm'); // Form for adding new items
const itemInput = document.getElementById('itemInput'); // Input field for item name
const itemList = document.getElementById('itemList'); // UL element to display items

/**
 * Fetch all items from the API and display them
 */
async function fetchItems() {
  const response = await fetch(API_URL); // GET request to API
  const items = await response.json();   // Convert response to JSON
  displayItems(items);                   // Render items in the UI
}

/**
 * Display items in the list
 * @param {Array} items - Array of item objects from the API
 */
function displayItems(items) {
  itemList.innerHTML = ''; // Clear current list

  items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'list-group-item'; // Bootstrap styling

    // Add item name and delete button
    li.innerHTML = `
      ${item.name}
      <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">Delete</button>
    `;

    itemList.appendChild(li); // Add to the list
  });
}

/**
 * Handle form submission to add a new item
 */
itemForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent page reload

  const newItem = { name: itemInput.value.trim() }; // Create new item object
  if (!newItem.name) return; // Do nothing if input is empty

  // POST request to add new item
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newItem)
  });

  itemInput.value = ''; // Clear input
  fetchItems();         // Refresh list
});

/**
 * Delete an item by ID
 * @param {number} id - ID of the item to delete
 */
async function deleteItem(id) {
  // DELETE request to remove item
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchItems(); // Refresh list
}

// Initial fetch when page loads
fetchItems();
