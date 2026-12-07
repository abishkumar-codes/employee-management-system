
// Step 1: Check JWT Token

const employeeToken = localStorage.getItem("token");

if (!employeeToken) {
    window.location.href = "login.html";
}

// Step 2: Logout Functionality

const employeeLogoutButton = document.getElementById("logoutButton");

employeeLogoutButton.addEventListener("click", function() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
});

// Step 3: HTML Elements

const employeeTableBody = document.getElementById("employeeTableBody");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const pageInfo = document.getElementById("pageInfo");

// Step 4: Pagination Variables

let currentPage = 0;
const pageSize = 5;
let totalPages = 0;

// Step 5: Fetch Employees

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

        employeeTableBody.innerHTML = "";

        totalPages = data.totalPages;

        if (data.content.length === 0) {

            employeeTableBody.innerHTML = `
                <tr>
                    <td colspan="6">No employees found</td>
                </tr>
            `;

        } else {

            data.content.forEach(function(employee) {

                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                    <td>${employee.salary}</td>
					<td>${employee.departmentName}</td>
					<td>
					    <button class="edit-button"
					        onclick="editEmployee(${employee.id})">
					        Edit
					    </button>
					</td>
                `;

                employeeTableBody.appendChild(row);

            });

        }

        // Update page information

        pageInfo.innerText = `Page ${currentPage + 1} of ${totalPages}`;

        // Disable buttons when required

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

// Step 6: Next Button

nextButton.addEventListener("click", function() {

    if (currentPage < totalPages - 1) {

        currentPage++;

        fetchEmployees();

    }

});

// Step 7: Previous Button

previousButton.addEventListener("click", function() {

    if (currentPage > 0) {

        currentPage--;

        fetchEmployees();

    }

});

// Step 8: Initial API Call

fetchEmployees();

// Search HTML Elements

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

// Search Employees Function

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

        employeeTableBody.innerHTML = "";

        if (employees.length === 0) {

            employeeTableBody.innerHTML = `
                <tr>
                    <td colspan="6">No employees found</td>
                </tr>
            `;

        } else {

            employees.forEach(function(employee) {

                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                    <td>${employee.salary}</td>
					<td>${employee.departmentName}</td>
					<td>
					    <button class="edit-button"
					        onclick="editEmployee(${employee.id})">
					        Edit
					    </button>
					</td>
                `;

                employeeTableBody.appendChild(row);

            });

        }

        // Hide pagination during search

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

// Search Button Click

searchButton.addEventListener("click", searchEmployees);


window.editEmployee = function(employeeId) {
    window.location.href = "employee-form.html?id=" + employeeId;
};