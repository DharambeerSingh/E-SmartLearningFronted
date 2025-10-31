document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = { email, password };

    try {
        const res = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        const message = await res.text(); // backend simple text return kar raha hai
        document.getElementById("message").innerText = message;

        if (message === "Login Successful") {
            // Redirect to home or courses page
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);
        }
    } catch (error) {
        console.error("Error:", error);
        document.getElementById("message").innerText = "Login Failed!";
    }
});
