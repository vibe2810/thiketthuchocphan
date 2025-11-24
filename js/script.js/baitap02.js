document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;
    const message = document.getElementById("message");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!name || !emailRegex.test(email) || !passwordRegex.test(password) || !terms) {
        message.textContent = "Vui lòng nhập đúng thông tin và đồng ý điều khoản.";
        return;
    }
    const user = { name, email, createdAt: new Date().toISOString() };
    localStorage.setItem("user", JSON.stringify(user));
    message.style.color = "green";
    message.textContent = "Đăng ký thành công!";
    this.reset();
});
