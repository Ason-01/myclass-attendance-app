// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyAyOsDwmUyyp5Kz9FttOu7t164thzbEo8c",
  authDomain: "class-attendance-app-20266.firebaseapp.com",
  projectId: "class-attendance-app-20266",
  storageBucket: "class-attendance-app-20266.firebasestorage.app",
  messagingSenderId: "1094095988673",
  appId: "1:1094095988673:web:72f166e5139a3e34a7b140",
  measurementId: "G-63ZZYCCGEY"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// ... (rest of your existing script.js code)

// MODIFIED markAttendance function
function markAttendance(status) {
    const student = students[currentStudentIndex];
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD format

    db.collection('attendance').add({
        rollNumber: student.rollNumber,
        name: student.name,
        status: status,
        date: today
    })
    .then(() => {
        console.log('Attendance for ${student.name} saved!');
        currentStudentIndex++;
        showStudent(currentStudentIndex);
    })
    .catch((error) => {
        console.error("Error writing document: ", error);
    });
}

// ... (rest of your existing code)
// Student data (replace with your actual student list)
const students = [
    { rollNumber: "101", name: "John Doe" },
    { rollNumber: "102", name: "Jane Smith" },
    { rollNumber: "103", name: "Peter Jones" },
    // Add all your students here
];

let currentStudentIndex = 0;

const startSection = document.getElementById('start-section');
const attendanceSection = document.getElementById('attendance-section');
const studentRoll = document.getElementById('student-roll');
const studentName = document.getElementById('student-name');
const startBtn = document.getElementById('start-btn');
const presentBtn = document.getElementById('present-btn');
const absentBtn = document.getElementById('absent-btn');

// Function to display the current student
function showStudent(index) {
    if (index < students.length) {
        studentRoll.textContent = students[index].rollNumber;
        studentName.textContent = students[index].name;
    } else {
        // All students marked
        attendanceSection.classList.add('hidden');
        alert("All students' attendance has been marked.");
    }
}

// Event listener for the start button
startBtn.addEventListener('click', () => {
    startSection.classList.add('hidden');
    attendanceSection.classList.remove('hidden');
    showStudent(currentStudentIndex);
});

// Function to handle attendance marking
function markAttendance(status) {
    console.log('Student ${students[currentStudentIndex].rollNumber} is ${status}');
    currentStudentIndex++;
    showStudent(currentStudentIndex);
    // Here we will later add the Firebase logic
}

presentBtn.addEventListener('click', () => markAttendance('Present'));
absentBtn.addEventListener('click', () => markAttendance('Absent'));

// Monthly stats functionality will be added later