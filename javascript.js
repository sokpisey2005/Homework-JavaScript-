// DATA ARRAY

let students = [
{ id: 1, name: "sok", age: 20, gender: "Male" },
{ id: 2, name: "maly", age: 25, gender: "Female" }
];

let editIndex = -1;

// DISPLAY DATA

function displayData() {

let output = document.getElementById("output");

output.innerHTML = "";

students.forEach((student, index) => {

    output.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>

            <td>
                <button class="edit"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
    `;

});
}

// ADD STUDENT / UPDATE STUDENT

function addStudent() {

let id = Number(document.getElementById("id").value);

let name = document.getElementById("name").value.trim();

let age = Number(document.getElementById("age").value);

let gender = document.getElementById("gender").value;

if (!id || !name || !age || !gender) {

    alert("Please input all data!");

    return;
}

if (age <= 0 || id <= 0) {

    alert("Please enter valid ID and Age!");

    return;
}

let exists = students.some((s, index) =>
    s.id === id && index !== editIndex
);

if (exists) {

    alert("ID already exists!");

    return;
}

let student = {
    id: id,
    name: name,
    age: age,
    gender: gender
};

if (editIndex === -1) {

    students.push(student);

    alert("Add Student Successfully!");

} else {

    students[editIndex] = student;

    alert("Update Successfully!");

    editIndex = -1;

}

clearForm();

displayData();
}

// EDIT STUDENT

function editStudent(index) {

let student = students[index];

document.getElementById("id").value = student.id;

document.getElementById("name").value = student.name;

document.getElementById("age").value = student.age;

document.getElementById("gender").value = student.gender;

editIndex = index;

document.getElementById("saveBtn").innerText =
    "Update Student";
}

// DELETE STUDENT

function deleteStudent(index) {

if (confirm("Are you sure to delete?")) {

    students.splice(index, 1);

    if (editIndex === index) {

        editIndex = -1;

        clearForm();

    } else if (editIndex > index) {

        editIndex--;

    }

    displayData();

    alert("Delete Successfully!");

}
}

// CLEAR FORM

function clearForm() {

document.getElementById("id").value = "";

document.getElementById("name").value = "";

document.getElementById("age").value = "";

document.getElementById("gender").value = "";

editIndex = -1;

document.getElementById("saveBtn").innerText =
    "Add Student";
}

// ESCAPE HTML

function escapeHTML(value) {

return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
})[char]);
}

// EXPORT CSV

function exportData() {

if (students.length === 0) {

    alert("No data to export!");

    return;
}

let csv = "ID,Name,Age,Gender\n";

students.forEach(student => {

    let row = [
        student.id,
        student.name,
        student.age,
        student.gender
    ];

    csv += row.map(value =>
        '"' + String(value).replace(/"/g, '""') + '"'
    ).join(",") + "\n";

});

let blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;"
});

let link = document.createElement("a");

let url = URL.createObjectURL(blob);

link.href = url;

link.download = "students.csv";

link.click();

URL.revokeObjectURL(url);
}

// INITIAL DATA

displayData();