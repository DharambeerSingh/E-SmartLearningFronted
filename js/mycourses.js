// Load all courses enrolled by a student
async function loadMyCourses() {
  try {
    const studentName = prompt("Enter your name to see your courses:");
    if (!studentName) return;

    const res = await fetch(`http://localhost:8080/api/enrollments?studentName=${studentName}`);
    const enrollments = await res.json();

    const container = document.getElementById("myCoursesContainer");
    container.innerHTML = "";

    enrollments.forEach(enroll => {
      const card = document.createElement("div");
      card.classList.add("course-card");

      card.innerHTML = `
        <h3>${enroll.courseTitle}</h3>
        <p><strong>Student:</strong> ${enroll.studentName}</p>
        <p><strong>Enrolled on:</strong> ${enroll.enrollmentDate}</p>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading my courses:", err);
  }
}

window.onload = loadMyCourses;
