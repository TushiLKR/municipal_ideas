document.addEventListener('DOMContentLoaded', () => {
    // Function to handle section switching
    window.showSection = function(sectionId) {
        // 1. Hide all content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // 2. Show the requested section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // 3. Update active state in sidebar navigation
        document.querySelectorAll('.nav-menu li').forEach(item => {
            item.classList.remove('active');
        });
        
        // Find the corresponding list item and set it as active
        document.querySelector(`.nav-menu li[onclick*='${sectionId}']`).classList.add('active');
    };

    // Placeholder function for adding a new category
    window.addCategory = function() {
        const input = document.getElementById('new-category-name');
        const categoryName = input.value.trim();

        if (categoryName) {
            const list = document.getElementById('category-list');
            const newLi = document.createElement('li');
            newLi.innerHTML = `${categoryName} <i class="fas fa-trash-alt delete-icon" onclick="deleteCategory(this)"></i>`;
            list.appendChild(newLi);
            input.value = '';
            alert(`Category '${categoryName}' added!`);
        } else {
            alert('Please enter a category name.');
        }
    };
    
    // Placeholder function for deleting a category
    window.deleteCategory = function(iconElement) {
        if(confirm("Are you sure you want to delete this category?")) {
            iconElement.parentElement.remove();
        }
    }

    // Initialize the view to show the Dashboard on load
    showSection('dashboard');
});