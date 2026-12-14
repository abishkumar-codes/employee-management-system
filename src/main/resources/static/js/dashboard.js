// Check User Role
const dashboardRole = localStorage.getItem("role");

// Get Add Employee Link
const dashboardAddEmployeeLink =
    document.getElementById("addEmployeeLink");

// Show Add Employee link only for ADMIN
if (dashboardRole !== "ADMIN") {
    dashboardAddEmployeeLink.style.display = "none";
}
// Step 1: Check JWT token

const token = localStorage.getItem("token");

// Step 2: If token is missing, redirect to login

if (!token) {
    window.location.href = "login.html";
}

// Step 3: Logout functionality

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function() {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "login.html";

});

// Step 4: Fetch Total Employees

async function fetchEmployeeCount() {

    try {

        const response = await fetch("/api/employees?page=0&size=1000", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Unable to fetch employees");
        }

        const data = await response.json();

        document.getElementById("totalEmployees").innerText =
            data.totalElements;

    } catch (error) {

        console.error("Employee API Error:", error);

        document.getElementById("totalEmployees").innerText = "Error";

    }

}

// Step 5: Call function

fetchEmployeeCount();

// Step 6: Fetch Total Departments

async function fetchDepartmentCount() {

    try {

        const response = await fetch("/api/departments", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Unable to fetch departments");
        }

        const departments = await response.json();

        document.getElementById("totalDepartments").innerText =
            departments.length;

    } catch (error) {

        console.error("Department API Error:", error);

        document.getElementById("totalDepartments").innerText = "Error";

    }

}

// Step 7: Call Department Function

fetchDepartmentCount();
