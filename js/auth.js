// authentication functions
// grab that database - do I need to have it twice?
// const SUPABASE_URL = 'https://uotvpwnsjftnslmawnck.supabase.co'
// const SUPABASE_ANON_KEY = 'sb_publishable_khMgFT3HLofq37mqebM5ww_UjYhVu3Y'
// const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Sign up a new user
// const userEmail = 'paulvincentcostanza@gmail.com'
// const userPassword = 'something_hashed69!'
// const redirectNewUserToHomePage = 'http://example.com/home'
// const redirectUserToResetPasswordPage = 'http://example.com/reset-password'

// Login
async function login(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    })

    if (error) {
        console.error(error.message)
        return false
    }

    return true
}

// Logout
async function logout() {
    const { error } = await supabaseClient.auth.signOut()

    if (error) {
        console.error(error.message)
        return
    }

    window.location.href = 'login.html'
}

// Check if someone is logged in before opening index.html
async function checkSession() {
    const { data, error } = await supabaseClient.auth.getSession()

    if (error || !data.session) {
        window.location.href = 'login.html'
        return false
    }

    console.log('User is authenticated, welcome ' + data.session.user.email)
    return true
}















// async function signUpNewUser() {
//     const { data, error } = await supabase.auth.signUp({
//         email: userEmail,
//         password: userPassword,
//         options: {
//             emailRedirectTo: redirectNewUserToHomePage
//         }
//     })
// }

// // New user sign in
// async function signInWithEmail() {
//     const { data, error } = await supabase.auth.signInWithPassword({
//         email: userEmail,
//         password: userPassword
//     })
// }

// Create a reset password
// need to configure in the redirect URLs on supabase
// await supabase.auth.resetPasswordForEmail(userEmail, {
//     redirectTo: redirectUserToResetPasswordPage
// })

// Change password
// await supabase.auth.updateUser({ password: userPassword })