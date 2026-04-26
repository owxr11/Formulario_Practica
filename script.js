const loginForm = document.getElementById('login-form')
const successMessage = document.getElementById('success-message')

loginForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const username = document.getElementById('username').value
    const password = document.getElementById('password').value

    console.log(username);
    console.log(password);

    if (username === 'pepito' && password === '123') {
        successMessage.style.display = "block"
        successMessage.textContent = 'Login Existoso'
    } else {
        alert('Usuario no encontrado')
    }
})