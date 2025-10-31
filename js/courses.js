// Load all courses from backend
async function loadCourses() {
  try {
    const res = await fetch("http://localhost:8080/api/courses");
    const courses = await res.json();

    const container = document.getElementById("coursesContainer");
    container.innerHTML = "";

    courses.forEach(course => {
      const card = document.createElement("div");
      card.classList.add("course-card");

      card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p><strong>Price:</strong> ₹${course.price}</p>
        <button onclick="enrollCourse('${course.title}')">Enroll Now</button>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading courses:", err);
  }
}

// Enroll function
async function enrollCourse(courseTitle) {
  const studentName = prompt("Enter your name to enroll:");

  if (!studentName) {
    alert("Enrollment cancelled!");
    return;
  }

  const enrollmentData = {
    studentName: studentName,
    courseTitle: courseTitle
  };

  try {
    const res = await fetch("http://localhost:8080/api/enrollments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enrollmentData)
    });

    if (res.ok) {
      alert(`🎉 You have successfully enrolled in "${courseTitle}"!`);
    } else {
      alert("❌ Enrollment failed.");
    }
  } catch (err) {
    console.error("Error enrolling:", err);
    alert("Server error. Please try again later.");
  }
}

// Load courses on page load
window.onload = loadCourses;
