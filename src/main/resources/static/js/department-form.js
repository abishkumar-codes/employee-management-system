
// Step 1: Get JWT Token

const departmentFormToken = localStorage.getItem("token");

// Step 2: Check Login

if (!departmentFormToken) {
    window.location.href = "login.html";
}

// Step 3: Check Edit Mode

const departmentParams = new URLSearchParams(window.location.search);

const departmentId = departmentParams.get("id");

const isEditMode = departmentId !== null;

// Step 4: Get HTML Elements

const departmentForm =
    document.getElementById("departmentForm");

const departmentMessage =
    document.getElementById("departmentMessage");

const departmentFormLogoutButton =
    document.getElementById("logoutButton");

// Step 5: Change Heading According to Mode

if (isEditMode) {
    document.querySelector(".topbar h1").innerText = "Edit Department";

    document.querySelector(".topbar p").innerText =
        "Update existing department details";

    document.querySelector("#saveDepartmentButton").innerText =
        "Update Department";
}

// Step 6: Logout Functionality

departmentFormLogoutButton.addEventListener("click", function() {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "login.html";

});

// Step 7: Load Existing Department Details

async function loadDepartmentDetails() {

    try {

        const response = await fetch("/api/departments/" + departmentId, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + departmentFormToken
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load department details");
        }

        const department = await response.json();

        document.getElementById("departmentName").value =
            department.departmentName;

        document.getElementById("departmentCode").value =
            department.departmentCode;

        document.getElementById("departmentLocation").value =
            department.departmentLocation;

    } catch (error) {

        departmentMessage.style.color = "red";
        departmentMessage.innerText = error.message;

        console.error("Load Department Error:", error);

    }
}

// Load details only in Edit Mode

if (isEditMode) {
    loadDepartmentDetails();
}

// Step 8: Submit Department Form

departmentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const departmentData = {

        departmentName:
            document.getElementById("departmentName").value.trim(),

        departmentCode:
            document.getElementById("departmentCode").value.trim(),

        departmentLocation:
            document.getElementById("departmentLocation").value.trim()

    };

    try {

        const response = await fetch(
            isEditMode
                ? "/api/departments/" + departmentId
                : "/api/departments",
            {
                method: isEditMode ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + departmentFormToken
                },

                body: JSON.stringify(departmentData)
            }
        );

        if (response.status === 403) {
            throw new Error("Admin role is required");
        }

        if (!response.ok) {
            throw new Error(
                isEditMode
                    ? "Unable to update department"
                    : "Unable to add department"
            );
        }

        const savedDepartment = await response.json();

        departmentMessage.style.color = "green";

        departmentMessage.innerText = isEditMode
            ? "Department updated successfully! ID: " + savedDepartment.id
            : "Department added successfully! ID: " + savedDepartment.id;

        if (!isEditMode) {
            departmentForm.reset();
        }

    } catch (error) {

        departmentMessage.style.color = "red";
        departmentMessage.innerText = error.message;

        console.error("Department Save Error:", error);

    }

});
