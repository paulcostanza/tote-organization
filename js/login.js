// handles the login form on the UI
const loginForm = document.getElementById('login-form')

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault()

    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const isSuccess = await login(email, password)

    if (isSuccess) {
        window.location.href = 'index.html'
    } else {
        document.getElementById('login-error').textContent = `Foo, that\'s an invalid email and/or password. Try again. Please don't hack me bro!`
    }
})