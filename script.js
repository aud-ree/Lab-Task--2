function registerStudent() {

    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let sid = document.getElementById("sid").value.trim();
    let email = document.getElementById("email").value.trim();
    let credit = document.getElementById("credit").value;
    let department = document.getElementById("department").value;

    let valid = true;

    // Clear previous error messages
    document.getElementById("fnameError").innerHTML = "";
    document.getElementById("lnameError").innerHTML = "";
    document.getElementById("sidError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("creditError").innerHTML = "";
    document.getElementById("departmentError").innerHTML = "";

    // First Name Validation
    if (fname == "") {
        document.getElementById("fnameError").innerHTML = "First Name is required";
        valid = false;
    }

    // Last Name Validation
    if (lname == "") {
        document.getElementById("lnameError").innerHTML = "Last Name is required";
        valid = false;
    }

    // Student ID Validation (Format: 23-54053-3)
    let idPattern = /^\d{2}-\d{5}-\d$/;

    if (!idPattern.test(sid)) {
        document.getElementById("sidError").innerHTML =
            "Student ID must be like 23-54053-3";
        valid = false;
    }

    // Email Validation
    let emailPattern = /^[a-zA-Z0-9._%+-]+@student\.aiub\.edu$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Email must be a valid @student.aiub.edu address";
        valid = false;
    }

    // Credit Validation
    if (credit === "" || credit < 0 || credit >= 148) {
        document.getElementById("creditError").innerHTML =
            "Credit must be between 0 and 147";
        valid = false;
    }

    // Department Validation
    if (department == "") {
        document.getElementById("departmentError").innerHTML =
            "Department is required";
        valid = false;
    }

    // If all validations pass
    if (valid) {

        let row = "<tr>";

        row += "<td>" + fname + " " + lname + "</td>";
        row += "<td>" + sid + "</td>";
        row += "<td>" + email + "</td>";
        row += "<td>" + credit + "</td>";
        row += "<td>" + department + "</td>";

        row += "</tr>";

        document.getElementById("studentList").innerHTML += row;

        // Reset the form
        document.querySelector("form").reset();
    }

    // Prevent page refresh
    return false;
}