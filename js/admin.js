let editingCourseId = null;

// Fetch all courses and display
async function fetchCourses() {
    try {
        const res = await fetch("http://localhost:8080/api/courses");
        const courses = await res.json();

        const coursesList = document.getElementById("coursesList");
        coursesList.innerHTML = "";

        courses.forEach(course => {
            const div = document.createElement("div");
            div.classList.add("course-card");
            div.innerHTML = `
                <h4>${course.title}</h4>
                <p>${course.description}</p>
                <p>Price: $${course.price}</p>
                <button onclick="editCourse(${course.id}, '${course.title}', '${course.description}', ${course.price})">Edit</button>
                <button onclick="deleteCourse(${course.id})">Delete</button>
            `;
            coursesList.appendChild(div);
        });

    } catch (error) {
        console.error("Error fetching courses:", error);
    }
}

// Add or Update Course
document.getElementById("saveBtn").addEventListener("click", async () => {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const price = parseFloat(document.getElementById("price").value);

    if (!title || isNaN(price)) {
        alert("Please fill title and price");
        return;
    }

    const course = { title, description, price };

    try {
        let res;
        if (editingCourseId) {
            // Update
            res = await fetch(`http://localhost:8080/api/courses/${editingCourseId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(course)
            });
            editingCourseId = null;
            document.getElementById("saveBtn").innerText = "Add Course";
        } else {
            // Add
            res = await fetch("http://localhost:8080/api/courses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(course)
            });
        }

        if (res.ok) {
            document.getElementById("title").value = "";
            document.getElementById("description").value = "";
            document.getElementById("price").value = "";
            fetchCourses();
        } else {
            alert("Error saving course");
        }

    } catch (error) {
        console.error("Error:", error);
    }
});

// Edit Course
function editCourse(id, title, description, price) {
    editingCourseId = id;
    document.getElementById("title").value = title;
    document.getElementById("description").value = description;
    document.getElementById("price").value = price;
    document.getElementById("saveBtn").innerText = "Update Course";
}

// Delete Course
async function deleteCourse(id) {
    if (!confirm("Are you sure you want to delete this course?")) return;

    try {
        const res = await fetch(`http://localhost:8080/api/courses/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            fetchCourses();
        } else {
            alert("Error deleting course");
        }

    } catch (error) {
        console.error("Error:", error);
    }
}

// Initial fetch
window.onload = fetchCourses;
