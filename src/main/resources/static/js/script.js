
console.log("Employee Management System");

// String
let employeeName = "Rahul";
let department = "IT";

// Number
let salary = 25000;
let age = 25;

// Boolean
let isActive = true;
let isPermanent = false;

// Salary calculation
let basicSalary = 25000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;

// Console output
console.log(employeeName);
console.log(department);
console.log(salary);
console.log(age);
console.log(isActive);
console.log(isPermanent);

console.log("Basic Salary: " + basicSalary);
console.log("Bonus: " + bonus);
console.log("Total Salary: " + totalSalary);

// Data types
console.log(typeof employeeName);
console.log(typeof salary);
console.log(typeof isActive);

// Webpage output
document.getElementById("result").innerText =
    "Employee Name: " + employeeName +
    "\nDepartment: " + department +
    "\nSalary: " + salary +
    "\nAge: " + age +
    "\nActive: " + isActive +
    "\nPermanent: " + isPermanent +
    "\nBasic Salary: " + basicSalary +
    "\nBonus: " + bonus +
    "\nTotal Salary: " + totalSalary;

	// Comparison Operators

	let employeeAge = 25;

	console.log(employeeAge > 18);
	console.log(employeeAge < 18);
	console.log(employeeAge >= 25);
	console.log(employeeAge === 25);
	console.log(employeeAge !== 25);
	
	// Logical Operators

	let username = "admin";
	let password = "12345";

	let isAdmin = true;
	let isManager = false;
	let isActiveEmployee = true;

	// AND
	console.log(username === "admin" && password === "12345");

	// OR
	console.log(isAdmin || isManager);

	// NOT
	console.log(!isActiveEmployee);
	
	// If-Else Statement

	let employeesAge = 25;

	if (employeesAge >= 18) {
	    console.log("Employee is eligible");
	} else {
	    console.log("Employee is not eligible");
	}
	
	
	if (username === "admin" && password === "12345") {
	    console.log("Login Successful");
	} else {
	    console.log("Invalid Username or Password");
	}
	

	if (salary >= 50000) {
	    console.log("High Salary");
	} else if (salary >= 25000) {
	    console.log("Average Salary");
	} else {
	    console.log("Low Salary");
	}
	
	// HTML Login Form


	function loginUser() {

	    let enteredUsername = document.getElementById("username").value;
	    let enteredPassword = document.getElementById("password").value;

	    if (enteredUsername === "admin" && enteredPassword === "12345") {

	        document.getElementById("result").innerText = "Login Successful";

	        document.getElementById("username").value = "";
	        document.getElementById("password").value = "";

	    } else {

	        document.getElementById("result").innerText = "Invalid Username or Password";

	    }

	}

	document.getElementById("loginForm").addEventListener("submit", function(event) {

	    event.preventDefault();

	    loginUser();

	});

	
	// Employee Salary Function

	function calculateEmployeeSalary(basicSalary, bonus) {

	    let totalSalary = basicSalary + bonus;

	    return totalSalary;

	}

	let employeeTotalSalary = calculateEmployeeSalary(25000, 5000);

	console.log("Employee Total Salary: " + employeeTotalSalary);
	
	// Arrow Function

	const calculateBonus = (salary) => {
	    return salary * 0.10;
	};

	let employeeBonus = calculateBonus(25000);

	console.log("Employee Bonus: " + employeeBonus);
	
	// Employee Array

	let employeeList = ["Rahul", "Amit", "Priya", "Rohit", "Neha"];

	console.log(employeeList);

	console.log(employeeList[0]);
	console.log(employeeList[1]);
	console.log(employeeList[2]);
	console.log(employeeList[3]);
	console.log(employeeList[4]);
	
	// Employee Array Length

	console.log("Total Employees: " + employeeList.length);

	console.log("First Employee: " + employeeList[0]);

	console.log("Last Employee: " + employeeList[employeeList.length - 1]);
	
	// Adding Employee
	employeeList.push("Karan");

	console.log("After Adding Employee:");
	console.log(employeeList);
	console.log("Total Employees: " + employeeList.length);

	// Removing Employee
	employeeList.pop();

	console.log("After Removing Employee:");
	console.log(employeeList);
	console.log("Total Employees: " + employeeList.length);
	
	// Adding at the beginning
	employeeList.unshift("Sahil");

	console.log("After Unshift:");
	console.log(employeeList);

	// Removing from the beginning
	employeeList.shift();

	console.log("After Shift:");
	console.log(employeeList);
	
	// loop  for printing all employees
	for (let employeeIndex = 0; employeeIndex < employeeList.length; employeeIndex++) {
	    console.log(employeeList[employeeIndex]);
	}
	
	let employeeOutputText = "";

	for (let employeeIndex = 0; employeeIndex < employeeList.length; employeeIndex++) {

	    employeeOutputText = employeeOutputText + employeeList[employeeIndex] + "\n";

	}

	document.getElementById("employeeListOutput").innerText = employeeOutputText;
	
	// total salary printing
	let employeeSalaries = [25000, 30000, 35000, 40000, 45000];
	
	let totalSalaries = 0;
	for(let salaryIndex = 0; salaryIndex<employeeSalaries.length; salaryIndex++) {
		totalSalaries = totalSalaries + employeeSalaries[salaryIndex];
	}
	console.log("Total saalry: " + totalSalaries);
	
	// find max salary
	let maxSalary = employeeSalaries[0];

	for (let maxIndex = 1; maxIndex < employeeSalaries.length; maxIndex++) {

	    if (employeeSalaries[maxIndex] > maxSalary) {

	        maxSalary = employeeSalaries[maxIndex];

	    }

	}

	console.log("Maximum Salary: " + maxSalary);
	
	// find min salary
	let minSalary = employeeSalaries[0];

	for (let minIndex = 1; minIndex < employeeSalaries.length; minIndex++) {

	    if (employeeSalaries[minIndex] < minSalary) {

	        minSalary = employeeSalaries[minIndex];

	    }

	}

	console.log("Minimum Salary: " + minSalary);
	
	//Employees with salary 35000 or above
	let highSalaryCount = 0;

	for (let countIndex = 0; countIndex < employeeSalaries.length; countIndex++) {

	    if (employeeSalaries[countIndex] >= 35000) {

	        highSalaryCount++;

	    }

	}

	console.log("Employees with salary 35000 or above: " + highSalaryCount);
	
	// counting even and odd salaries
	let evenSalaryCount = 0;
	let oddSalaryCount = 0;

	for (let salaryCountIndex = 0; salaryCountIndex < employeeSalaries.length; salaryCountIndex++) {

	    if (employeeSalaries[salaryCountIndex] % 2 === 0) {

	        evenSalaryCount++;

	    } else {

	        oddSalaryCount++;

	    }

	}

	console.log("Even Salaries: " + evenSalaryCount);
	console.log("Odd Salaries: " + oddSalaryCount);
	
	// Employee search by name
	let searchEmployee = "Priya";
	let employeeFound = false;
	
	for (let searchIndex = 0; searchIndex < employeeList.length; searchIndex++) {

	    if (employeeList[searchIndex] === searchEmployee) {

	        employeeFound = true;
	        break;

	    }

	}

	if (employeeFound) {
	    console.log(searchEmployee + " found in Employee List");
	} else {
	    console.log(searchEmployee + " not found in Employee List");
	}
	
	// while loop check
	let whileNumber = 1;

	while (whileNumber <= 5) {

	    console.log(whileNumber);

	    whileNumber++;

	}
	
	// do while loop check
	let doNumber = 1;

	do {

	    console.log(doNumber);

	    doNumber++;

	} while (doNumber <= 5);
	
	for (let employeeNameItem of employeeList) {

	    console.log(employeeNameItem);

	}
	
	// objects
	let employee = {
	    name: "Rahul",
	    age: 25,
	    salary: 35000,
	    department: "HR",

	    displayDetails: function() {
	        console.log("Employee Name: " + this.name);
	        console.log("Employee Age: " + this.age);
	        console.log("Employee Salary: " + this.salary);
	        console.log("Employee Department: " + this.department);
	    }
	};
	employee.displayDetails();
	
	// Update existing properties
	employee.salary = 35000;
	employee.department = "HR";

	// Add new property
	employee.designation = "Senior Developer";

	// Delete property
	delete employee.email;

	// Display updated object
	console.log("Updated Employee Details:");
	console.log(employee);
	
	let propertyName = "salary";

	console.log("Employee Salary: " + employee[propertyName]);

	propertyName = "department";

	console.log("Employee Department: " + employee[propertyName]);
	
	//multiple employee object
	let employees = [
	    {
	        name: "Rahul",
	        salary: 25000,
	        department: "IT"
	    },

	    {
	        name: "Amit",
	        salary: 30000,
	        department: "HR"
	    },

	    {
	        name: "Priya",
	        salary: 35000,
	        department: "Finance"
	    }
	];
	
	console.log(employees[0].name);
	console.log(employees[1].name);
	console.log(employees[2].name);
	
	for(let emp of employees) {
		
		console.log("Employee Name: " + emp.name);
		console.log("Salary: " + emp.salary);
		console.log("Department: " + emp.department);
		
	}
	
	//search employee 
	let searchName = "Ansh";

	for (let emp of employees) {

	    if (emp.name === searchName) {

	        console.log("Employee Found!");
	        console.log("Name: " + emp.name);
	        console.log("Salary: " + emp.salary);
	        console.log("Department: " + emp.department);

	    }

	}
	
	
	let found = false;

	for (let emp of employees) {

	    if (emp.name === searchName) {
	        console.log(emp);
	        found = true;
	        break;
	    }

	}

	if (found === false) {
	    console.log("Employee Not Found");
	}
	
	// salary update
	for(let emp of employees) {
		
		if(emp.name == "Amit") {
			
			emp.salary = 40000;
			
			console.log("Amit's salary Updated!");
		}
	}
	console.log(employees);
	
	//add new employee in our existing employee list
	let newEmployee = {
	    name: "Rohit",
	    salary: 32000,
	    department: "Sales"
	};

	employees.push(newEmployee);

	console.log("New Employee Added!");
	console.log(employees);
	
	//Remove employee from list
	let remainingEmployees = employees.filter(function(emp) {
	    return emp.name !== "Amit";
	});

	console.log("Employees after removal:");
	console.log(remainingEmployees);
	
	//find employee record
	let selectedEmployee = employees.find(function(emp) {
	    return emp.name === "Amit";
	});

	console.log("Selected Employee:");
	console.log(selectedEmployee);
	
	let employeeNames = employees.map(function(emp) {
	    return emp.name;
	});

	console.log("Employee Names:");
	console.log(employeeNames);
	
	employees.forEach(function(emp) {
	    console.log("Employee Name: " + emp.name);
	    console.log("Employee Salary: " + emp.salary);
	});
	
	let hasHighSalary = employees.some(function(emp) {
	    return emp.salary >= 40000;
	});

	console.log("Any employee has salary >= 40000?");
	console.log(hasHighSalary);
	
	let allEmployeesHaveMinimumSalary = employees.every(function(emp) {
	    return emp.salary >= 20000;
	});

	console.log("All employees have salary >= 20000?");
	console.log(allEmployeesHaveMinimumSalary);
	
	let totalEmployeeSalary = employees.reduce(function(total, emp) {
	    return total + emp.salary;
	}, 0);

	console.log("Total Employee Salary:");
	console.log(totalEmployeeSalary);
	
	let sortedEmployees = [...employees];

	sortedEmployees.sort(function(emp1, emp2) {
	    return emp1.salary - emp2.salary;
	});

	console.log("Employees sorted by salary:");
	console.log(sortedEmployees);
	
	let hasRahul = employeeNames.includes("Rahul");

	console.log("Is Rahul present?");
	console.log(hasRahul);
	
	let employeesSortedByName = [...employees];

	employeesSortedByName.sort(function(emp1, emp2) {
	    return emp1.name.localeCompare(emp2.name);
	});

	console.log("Employees in Alphabetical Order:");
	console.log(employeesSortedByName);
	
	let resultElement = document.getElementById("result");

	console.log(resultElement);
	resultElement.innerText = "Welcome to Employee Management System!";
	
	resultElement.innerHTML = `
	    <h2>Employee Added Successfully!</h2>
	    <p>Employee Name: Rahul</p>
	    <p>Salary: 25000</p>
	`;
	
	let mainHeading = document.querySelector("h1");

	console.log(mainHeading);

	mainHeading.innerText = "Welcome to EMS Dashboard";
	
	let employeeParagraphs = document.querySelectorAll(".employee-info p");

	console.log(employeeParagraphs);

	employeeParagraphs.forEach(function(paragraph) {
	    paragraph.style.color = "blue";
	});
	
	mainHeading.style.color = "blue";

	mainHeading.style.backgroundColor = "lightgray";

	mainHeading.style.padding = "15px";

	mainHeading.style.borderRadius = "10px";

	mainHeading.style.textAlign = "center";
	
	mainHeading.classList.add("highlight");
	
	let newEmployeeHeading = document.createElement("h2");

	newEmployeeHeading.innerText = "New Employee Added";

	console.log(newEmployeeHeading);
	document.body.appendChild(newEmployeeHeading);
	
	let employeeContainer = document.getElementById("employeeContainer");
	
	console.log(employeeContainer);

	employees.forEach(function(emp) {

	    let employeeCard = document.createElement("p");

	    employeeCard.innerText =
	        "Name: " + emp.name +
	        " | Salary: " + emp.salary +
	        " | Department: " + emp.department;

	    employeeContainer.appendChild(employeeCard);

	});
	
	let firstEmployee = employeeContainer.firstElementChild;

	employeeContainer.removeChild(firstEmployee);
	
	let secondEmployee = employeeContainer.children[1];

	secondEmployee.remove();
	
	let employeeHeading = document.querySelector("#employeeContainer");

	employeeHeading.setAttribute("class", "employee-box");

	employeeHeading.setAttribute("title", "All Employee Records");

	console.log(employeeHeading);
	
	
	let welcomeButton = document.getElementById("welcomeButton");

	let welcomeMessage = document.getElementById("welcomeMessage");

	welcomeButton.addEventListener("click", function() {

	    welcomeMessage.innerText = "Welcome to Employee Management System!";

	});
	
	
	let addEmployeeButton = document.getElementById("addEmployeeButton");

	let newEmployeeName = document.getElementById("newEmployeeName");

	let dynamicEmployeeList = document.getElementById("dynamicEmployeeList");

	addEmployeeButton.addEventListener("click", function() {

	    let enteredName = newEmployeeName.value;

	    if (enteredName.trim() === "") {
	        alert("Please enter employee name!");
	        return;
	    }

	    let employeeParagraph = document.createElement("p");

	    employeeParagraph.innerText = "Employee Name: " + enteredName;

	    dynamicEmployeeList.appendChild(employeeParagraph);

	    newEmployeeName.value = "";

	});
	
	
	let deleteButtons = document.querySelectorAll(".deleteEmployeeButton");

	deleteButtons.forEach(function(button) {

	    button.addEventListener("click", function() {

	        let employeeParagraph = button.parentElement;

	        employeeParagraph.remove();

	    });

	});
	
	
	let showEmployeeButton = document.getElementById("showEmployeeButton");

	showEmployeeButton.addEventListener("click", function() {

	    let name = document.getElementById("employeeName").value;

	    let email = document.getElementById("employeeEmail").value;

	    let salary = document.getElementById("employeeSalary").value;

	    let output = document.getElementById("employeeDetailsOutput");

	    output.innerText =
	        "Employee Name: " + name +
	        " | Email: " + email +
	        " | Salary: " + salary;

	});
	
	
	let liveEmployeeName = document.getElementById("liveEmployeeName");

	let liveNameOutput = document.getElementById("liveNameOutput");

	liveEmployeeName.addEventListener("input", function() {

	    liveNameOutput.innerText = "Employee Name: " + liveEmployeeName.value;

	});
	
	
	let employeeDepartment = document.getElementById("employeeDepartment");

	let departmentOutput = document.getElementById("departmentOutput");

	employeeDepartment.addEventListener("change", function() {

	    departmentOutput.innerText =
	        "Selected Department: " + employeeDepartment.value;

	});
	
	
	let registrationForm = document.getElementById("employeeRegistrationForm");

	let registrationOutput = document.getElementById("registrationOutput");

	registrationForm.addEventListener("submit", function(event) {

	    event.preventDefault();

	    let form = event.target;

	    let employeeData = {
	        name: form.elements["name"].value.trim(),
	        email: form.elements["email"].value.trim(),
	        salary: Number(form.elements["salary"].value)
	    };

	    if (employeeData.name === "") {
	        registrationOutput.innerText = "Name cannot be empty!";
	        return;
	    }

	    if (!Number.isFinite(employeeData.salary) || employeeData.salary <= 0) {
	        registrationOutput.innerText = "Enter a valid salary!";
	        return;
	    }

	    let tableRow = document.createElement("tr");

		if (editingRow !== null) {

		    editingRow.children[0].innerText = employeeData.name;
		    editingRow.children[1].innerText = employeeData.email;
		    editingRow.children[2].innerText = employeeData.salary;

		    editingRow = null;

		} else {

		    let tableRow = document.createElement("tr");

		    tableRow.innerHTML = `
		        <td>${employeeData.name}</td>
		        <td>${employeeData.email}</td>
		        <td>${employeeData.salary}</td>
		        <td>
		            <button type="button" class="editEmployeeButton">
		                Edit
		            </button>
					<br>
					<button = type="button" class="deleteEmployeeButton">
					Delete
					</button>
		        </td>
		    `;

		    employeeTableBody.appendChild(tableRow);

		}

	    registrationOutput.innerText = "Employee Added Successfully!";

	    form.reset();

	});
	
	let employeeTableBody = document.getElementById("employeeTableBody");
	
	
	let editingRow = null;

	employeeTableBody.addEventListener("click", function(event) {

	    if (event.target.classList.contains("editEmployeeButton")) {

	        editingRow = event.target.parentElement.parentElement;

	        let name = editingRow.children[0].innerText;
	        let email = editingRow.children[1].innerText;
	        let salary = editingRow.children[2].innerText;

	        document.getElementById("registrationName").value = name;
	        document.getElementById("registrationEmail").value = email;
	        document.getElementById("registrationSalary").value = salary;

	    }

	});
	
	
	employeeTableBody.addEventListener("click", function(event) {

	    if (event.target.classList.contains("deleteEmployeeButton")) {

	        let selectedRow = event.target.parentElement.parentElement;

	        if (editingRow === selectedRow) {
	            editingRow = null;
	            registrationForm.reset();
	        }

	        selectedRow.remove();

	    }

	});
	