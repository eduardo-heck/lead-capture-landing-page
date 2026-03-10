const SUPABASE_URL = "https://fikzbjjornqsotiklfqm.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpa3piampvcm5xc290aWtsZnFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNTQ2MzYsImV4cCI6MjA4ODczMDYzNn0.jIMjmrsUz-FERhqn6eshf7FOV9BVJXrs9fjGXL8CE3w"

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const form = document.getElementById("leadForm")
const message = document.getElementById("message")
const submitButton = document.getElementById("submitButton")

form.addEventListener("submit", async function (event) {
    event.preventDefault()

    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const phone = document.getElementById("phone").value.trim()
    const interest = document.getElementById("interest").value

    if (!name || !email || !phone || !interest) {
        message.textContent = "Please fill in all fields."
        message.style.color = "red"
        return
    }

    submitButton.disabled = true
    submitButton.textContent = "Sending..."
    message.textContent = ""

    const { error } = await supabaseClient
        .from("leads")
        .insert([
            {
                name,
                email,
                phone,
                interest
            }
        ])

    if (error) {
        console.error("Supabase error:", error)
        message.textContent = "Something went wrong. Please try again."
        message.style.color = "red"
        submitButton.disabled = false
        submitButton.textContent = "Submit"
        return
    }

    message.textContent = "Your information has been submitted successfully!"
    message.style.color = "green"
    form.reset()
    submitButton.disabled = false
    submitButton.textContent = "Submit"
})