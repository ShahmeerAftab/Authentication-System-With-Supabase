// Supabase Initialization
const supabaseUrl = "https://mpbqrwvhmxjutchxziqk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wYnFyd3ZobXhqdXRjaHh6aXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2MTU4NzUsImV4cCI6MjA3MjE5MTg3NX0.scsp-EZPpO-RR7KIZMwAwStSEA0JNems6a-acpW9dr8";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
console.log(supabase);

// Form Event
const form = document.querySelector("#form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Email Input
  const emailInput = document.querySelector("#email").value;
  console.log(emailInput);

  // Password Input
  const password = document.querySelector("#password").value;
  console.log(password);

  // Show Message

  const messagePara = document.querySelector("#message");

  const submitBtn = document.querySelector("#submitBtn");
  submitBtn.disabled = true;
  submitBtn.innerText = "Logging in...";

  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailInput,
    password,
  });

  if (error) {
    messagePara.innerText = error.message;
    messagePara.style.color = "red";
    submitBtn.disabled = false;
    submitBtn.innerText = "Login";
  } else {
    if (data.session) {
      messagePara.innerText = "Login Successful";
      messagePara.style.color = "purple-200";
      console.log(data.session);
    }

    // Get User
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      console.log(userError.message);
    } else if (userData?.user) {
      console.log(userData.user);
    } else {
      messagePara.innerText = "Email not confirmed yet!";
      messagePara.style.color = "orange";
      console.log("No session yet. User must confirm email.");
    }
  }

  submitBtn.disabled = false;
  submitBtn.innerText = "Login";
});

const signUpBtn = document.querySelector("#signUpBtn");
signUpBtn.addEventListener("click", () => {
  window.location.href = "signup.html";
});


// Forgot Password Functionality
const forgotPassword=document.querySelector("#forgotPassword");
forgotPassword.addEventListener("click",()=>{
  window.location.href="forgot.html";
})

if (error) {
  console.log(error.message);
} else {
  console.log(data);
}
