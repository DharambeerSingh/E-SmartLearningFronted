document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = { name, email, password };

    try {
        const res = await fetch("http://localhost:8080/api/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        const data = await res.json();
        document.getElementById("message").innerText = "Registration Successful!";
        document.getElementById("registerForm").reset();
    } catch (error) {
        console.error("Error:", error);
        document.getElementById("message").innerText = "Registration Failed!";
    }
});
