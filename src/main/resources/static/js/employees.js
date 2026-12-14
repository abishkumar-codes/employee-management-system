
// Step 1: Check JWT Token
const employeeToken = localStorage.getItem("token");
const employeeRole = localStorage.getItem("role");

if (!employeeToken) {
    window.location.href = "login.html";
}

// Step 2: Logout Functionality
const employeeLogoutButton = document.getElementById("logoutButton");

employeeLogoutButton.addEventListener("click", function() {
    localStorage.removeItem("token");
	localStorage.removeItem("role");
    window.location.href = "login.html";
});

// Step 3: HTML Elements
const employeeTableBody = document.getElementById("employeeTableBody");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const pageInfo = document.getElementById("pageInfo");

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

// Step 4: Pagination Variables
let currentPage = 0;
const pageSize = 5;
let totalPages = 0;

// Step 5: Display Employees
function displayEmployees(employees) {

    employeeTableBody.innerHTML = "";

    if (employees.length === 0) {
        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6">No employees found</td>
            </tr>
        `;
        return;
    }

    employees.forEach(function(employee) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.salary}</td>
            <td>${employee.departmentName}</td>
			<td>
			    ${
			        employeeRole === "ADMIN"
			        ? `
			            <button class="edit-button"
			                onclick="editEmployee(${employee.id})">
			                Edit
			            </button>

			            <button class="delete-button"
			                onclick="deleteEmployee(${employee.id})">
			                Delete
			            </button>
			          `
			        : "View Only"
			    }
			</td>
        `;

        employeeTableBody.appendChild(row);
    });
}

// Step 6: Fetch Employees
async function fetchEmployees() {

    try {

        const response = await fetch(
            `/api/employees?page=${currentPage}&size=${pageSize}&sortBy=id&direction=asc`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + employeeToken
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to fetch employees");
        }

        const data = await response.json();

        totalPages = data.totalPages;

        displayEmployees(data.content);

        pageInfo.innerText = `Page ${currentPage + 1} of ${totalPages}`;

        previousButton.disabled = currentPage === 0;
        nextButton.disabled = currentPage >= totalPages - 1;

    } catch (error) {

        console.error("Employee API Error:", error);

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6">Unable to load employees</td>
            </tr>
        `;
    }
}

// Step 7: Next Button
nextButton.addEventListener("click", function() {

    if (currentPage < totalPages - 1) {
        currentPage++;
        fetchEmployees();
    }
});

// Step 8: Previous Button
previousButton.addEventListener("click", function() {

    if (currentPage > 0) {
        currentPage--;
        fetchEmployees();
    }
});

// Step 9: Search Employees
async function searchEmployees() {

    const name = searchInput.value.trim();

    if (name === "") {
        currentPage = 0;
        fetchEmployees();
        return;
    }

    try {

        const response = await fetch(
            `/api/employees/search?name=${encodeURIComponent(name)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + employeeToken
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to search employees");
        }

        const employees = await response.json();

        displayEmployees(employees);

        pageInfo.innerText = `Search Results: ${employees.length}`;

        previousButton.disabled = true;
        nextButton.disabled = true;

    } catch (error) {

        console.error("Search Error:", error);

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6">Unable to search employees</td>
            </tr>
        `;
    }
}

searchButton.addEventListener("click", searchEmployees);

// Step 10: Edit Employee
window.editEmployee = function(employeeId) {

    window.location.href = "employee-form.html?id=" + employeeId;
};

// Step 11: Delete Employee
window.deleteEmployee = async function(employeeId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            "/api/employees/" + employeeId,
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + employeeToken
                }
            }
        );

        if (response.status === 403) {
            throw new Error("Access denied. Admin role is required.");
        }

        if (!response.ok) {
            throw new Error("Unable to delete employee");
        }

        alert("Employee deleted successfully!");

        // Refresh current page
        fetchEmployees();

    } catch (error) {

        alert(error.message);
        console.error("Delete Error:", error);
    }
};

// Step 12: Initial API Call
fetchEmployees();
