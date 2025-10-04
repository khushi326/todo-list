const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    const taskText = inputBox.value.trim();

    if (taskText === '') {
        alert("You must write a task!");
    } else {
        // 1. Create the new list item
        let li = document.createElement("li");
        
        // 2. Add the task text wrapped in a span 
        let textSpan = document.createElement("span");
        textSpan.className = 'task-text';
        textSpan.innerHTML = taskText;
        li.appendChild(textSpan);

        // 3. Create the delete button (the 'x')
        let deleteBtn = document.createElement("span");
        deleteBtn.innerHTML = "\u00D7"; // Unicode for 'x'
        deleteBtn.className = "delete-btn"; // Class for styling/detection
        li.appendChild(deleteBtn);

        // 4. Append the new task to the list
        listContainer.appendChild(li);
    }
    inputBox.value = ""; // Clear the input field
    // Optionally call a saveData() function here if you want tasks to persist
}

// Add event listener for completing or deleting a task
listContainer.addEventListener("click", function(e) {
    const target = e.target;

    // Check if the click was on a <li> or its inner <span>
    if (target.closest('li')) {
        const li = target.closest('li');

        // If the delete button was NOT clicked, toggle the 'checked' class
        if (!target.classList.contains('delete-btn')) {
            li.classList.toggle("checked");
        }
    } 
    
    // If the delete 'x' button was clicked, remove the parent list item
    if (target.classList.contains('delete-btn')) {
        target.parentElement.remove();
    }
}, false);

// Optional: Allow adding tasks by pressing Enter
inputBox.addEventListener("keypress", function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});