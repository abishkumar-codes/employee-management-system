
// Step 1: Get JWT Token
const departmentToken = localStorage.getItem("token");

// Step 2: Check Login
if (!departmentToken) {
    window.location.href = "login.html";
}

// Step 3: Get HTML Elements
const departmentTableBody =
    document.getElementById("departmentTableBody");

const departmentLogoutButton =
    document.getElementById("logoutButton");

// Step 4: Logout Functionality
departmentLogoutButton.addEventListener("click", function() {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "login.html";

});

// Step 5: Fetch All Departments
async function fetchDepartments() {

    try {

        const response = await fetch("/api/departments", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + departmentToken
            }
        });

        if (!response.ok) {
            throw new Error("Unable to fetch departments");
        }

        const departments = await response.json();

        displayDepartments(departments);

    } catch (error) {

        console.error("Department API Error:", error);

        departmentTableBody.innerHTML = `
            <tr>
                <td colspan="5">Unable to load departments</td>
            </tr>
        `;

    }

}

// Step 6: Display Departments
function displayDepartments(departments) {

    departmentTableBody.innerHTML = "";

    if (departments.length === 0) {

        departmentTableBody.innerHTML = `
            <tr>
                <td colspan="5">No departments found</td>
            </tr>
        `;

        return;
    }

    departments.forEach(function(department) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${department.id}</td>
            <td>${department.departmentName}</td>
            <td>${department.departmentCode}</td>
            <td>${department.departmentLocation}</td>
			<td>
			    ${
			        localStorage.getItem("role") === "ADMIN"
			        ?
			        `
			            <button onclick="editDepartment(${department.id})">
			                Edit
			            </button>

			            <button onclick="deleteDepartment(${department.id})">
			                Delete
			            </button>
			        `
			        :
			        "View Only"
			    }
			</td>
        `;

        departmentTableBody.appendChild(row);

    });

}

// Step 7: Call Fetch Function
fetchDepartments();


// Step 8: Check User Role

const departmentRole = localStorage.getItem("role");

// Get Add Department Button

const addDepartmentButton =
    document.getElementById("addDepartmentButton");

// Show Button Only for ADMIN

if (departmentRole !== "ADMIN") {
    addDepartmentButton.style.display = "none";
}

// Add Department Button Click

addDepartmentButton.addEventListener("click", function() {
    window.location.href = "department-form.html";
});

// Step 9: Delete Department

async function deleteDepartment(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this department?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch("/api/departments/" + id, {
            method: "DELETE",
            headers: {
                "Authorization": "Bearer " + departmentToken
            }
        });

        if (!response.ok) {
            throw new Error("Unable to delete department");
        }

        alert("Department deleted successfully!");

        // Refresh Department List
        fetchDepartments();

    } catch (error) {

        alert(error.message);

        console.error("Delete Department Error:", error);
    }
}
// Step 10: Edit Department

function editDepartment(id) {

    window.location.href = "department-form.html?id=" + id;

}

