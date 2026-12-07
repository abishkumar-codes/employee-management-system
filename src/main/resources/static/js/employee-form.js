
// Step 1: Check JWT Token

const employeeFormToken = localStorage.getItem("token");

if (!employeeFormToken) {
    window.location.href = "login.html";
}

// Step 2: Get HTML Elements

const employeeForm = document.getElementById("employeeForm");
const departmentSelect = document.getElementById("departmentId");
const employeeMessage = document.getElementById("employeeMessage");
const saveEmployeeButton = document.getElementById("saveEmployeeButton");
const formLogoutButton = document.getElementById("logoutButton");

// Step 3: Check Edit Mode

const urlParams = new URLSearchParams(window.location.search);
const employeeId = urlParams.get("id");

const isEditMode = employeeId !== null;

// Change Heading and Button Text

if (isEditMode) {

    document.querySelector(".topbar h1").innerText = "Edit Employee";

    document.querySelector(".form-section h2").innerText =
        "Update Employee Details";

    saveEmployeeButton.innerText = "Update Employee";
}

// Step 4: Logout Functionality

formLogoutButton.addEventListener("click", function() {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});

// Step 5: Fetch Departments from Backend

async function loadDepartments() {

    try {

        const response = await fetch("/api/departments", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + employeeFormToken
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load departments");
        }

        const departments = await response.json();

        departmentSelect.innerHTML =
            '<option value="">Select Department</option>';

        departments.forEach(function(department) {

            const option = document.createElement("option");

            option.value = department.id;
            option.textContent = department.departmentName;

            departmentSelect.appendChild(option);

        });

    } catch (error) {

        employeeMessage.innerText = error.message;
        employeeMessage.style.color = "red";

    }

}

// Step 6: Fetch Existing Employee Details

async function loadEmployeeDetails() {

    try {

        const response = await fetch("/api/employees/" + employeeId, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + employeeFormToken
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load employee details");
        }

        const employee = await response.json();

        document.getElementById("name").value = employee.name;
        document.getElementById("email").value = employee.email;
        document.getElementById("salary").value = employee.salary;

        departmentSelect.value = employee.departmentId;

    } catch (error) {

        employeeMessage.innerText = error.message;
        employeeMessage.style.color = "red";

    }

}

// Step 7: Load Departments First, Then Employee Details

async function initializeForm() {

    await loadDepartments();

    if (isEditMode) {
        await loadEmployeeDetails();
    }

}

initializeForm();

// Step 8: Save or Update Employee

employeeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const salary = Number(document.getElementById("salary").value);
    const departmentId = Number(departmentSelect.value);

    const employeeData = {
        name: name,
        email: email,
        salary: salary,
        departmentId: departmentId
    };

    saveEmployeeButton.disabled = true;

    saveEmployeeButton.innerText = isEditMode
        ? "Updating..."
        : "Saving...";

    employeeMessage.innerText = "";

    try {

        const url = isEditMode
            ? "/api/employees/" + employeeId
            : "/api/employees";

        const method = isEditMode ? "PUT" : "POST";

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + employeeFormToken
            },

            body: JSON.stringify(employeeData)

        });

        if (response.status === 403) {
            throw new Error("Access denied. Admin role is required.");
        }

        if (!response.ok) {
            throw new Error("Unable to save employee. Please check the details.");
        }

        const savedEmployee = await response.json();

        employeeMessage.innerText = isEditMode
            ? "Employee updated successfully! Employee ID: " + savedEmployee.id
            : "Employee added successfully! Employee ID: " + savedEmployee.id;

        employeeMessage.style.color = "green";

        if (!isEditMode) {
            employeeForm.reset();
        }

    } catch (error) {

        employeeMessage.innerText = error.message;
        employeeMessage.style.color = "red";

    } finally {

        saveEmployeeButton.disabled = false;

        saveEmployeeButton.innerText = isEditMode
            ? "Update Employee"
            : "Save Employee";

    }

});
