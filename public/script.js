
let isEditMode = false;
let currentStudentId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadStudents();
  document.getElementById('student-form').addEventListener('submit', handleFormSubmit);
  document.getElementById('cancel-btn').addEventListener('click', cancelEdit);
  document.getElementById('search-btn').addEventListener('click', searchStudents);
  document.getElementById('search-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchStudents();
  });
});

async function loadStudents(searchTerm = '') {
  try {
    const url = searchTerm ? `/api/students?search=${encodeURIComponent(searchTerm)}` : '/api/students';
    const response = await fetch(url);
    const students = await response.json();
    displayStudents(students);
  } catch (error) {
    console.error('Error loading students:', error);
  }
}

function displayStudents(students) {
  const tbody = document.getElementById('students-tbody');
  tbody.innerHTML = '';

  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.rollNo}</td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>${student.year}</td>
      <td>
        <button class="edit-btn" onclick="editStudent('${student._id}')">Edit</button>
        <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

async function handleFormSubmit(e) {
  e.preventDefault();

  const studentData = {
    name: document.getElementById('name').value,
    rollNo: document.getElementById('rollNo').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value,
    year: parseInt(document.getElementById('year').value)
  };

  try {
    let response;
    if (isEditMode) {
      response = await fetch(`/api/students/${currentStudentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(studentData)
      });
    } else {
      response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(studentData)
      });
    }

    if (response.ok) {
      resetForm();
      loadStudents();
    } else {
      alert('Error saving student');
    }
  } catch (error) {
    console.error('Error saving student:', error);
    alert('Error saving student');
  }
}

async function editStudent(id) {
  try {
    const response = await fetch(`/api/students`);
    const students = await response.json();
    const student = students.find(s => s._id === id);

    if (student) {
      isEditMode = true;
      currentStudentId = id;
      document.getElementById('student-id').value = id;
      document.getElementById('name').value = student.name;
      document.getElementById('rollNo').value = student.rollNo;
      document.getElementById('email').value = student.email;
      document.getElementById('course').value = student.course;
      document.getElementById('year').value = student.year;
      document.getElementById('form-title').textContent = 'Edit Student';
      document.getElementById('submit-btn').textContent = 'Update Student';
      document.getElementById('cancel-btn').style.display = 'inline-block';
    }
  } catch (error) {
    console.error('Error loading student:', error);
  }
}

async function deleteStudent(id) {
  if (confirm('Are you sure you want to delete this student?')) {
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        loadStudents();
      } else {
        alert('Error deleting student');
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Error deleting student');
    }
  }
}

function cancelEdit() {
  resetForm();
}

function resetForm() {
  isEditMode = false;
  currentStudentId = null;
  document.getElementById('student-form').reset();
  document.getElementById('form-title').textContent = 'Add Student';
  document.getElementById('submit-btn').textContent = 'Add Student';
  document.getElementById('cancel-btn').style.display = 'none';
}

function searchStudents() {
  const searchTerm = document.getElementById('search-input').value;
  loadStudents(searchTerm);
}
