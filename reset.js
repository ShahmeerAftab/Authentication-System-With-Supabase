// Supabase Initialization
const supabaseUrl = "https://mpbqrwvhmxjutchxziqk.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wYnFyd3ZobXhqdXRjaHh6aXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2MTU4NzUsImV4cCI6MjA3MjE5MTg3NX0.scsp-EZPpO-RR7KIZMwAwStSEA0JNems6a-acpW9dr8";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
console.log(supabase);

// Check Session
(async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error) {
    console.log(error.message);
  } else if (!session) {
    console.log("No active session. Please open this page from the reset email link.");
    alert("Please open this page using the password reset link sent to your email.");
  } else {
    console.log(session);
  }
})();

// resetForm Event
const resetForm = document.querySelector("#resetForm");
resetForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // password input
  const newPassword = document.querySelector("#password").value;
  console.log(newPassword);

  // Supabase reset API
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    console.log(error.message);
  } else {
    console.log(data);
    alert(" Password reset successfully! You can now login.");
    window.location.href = "login.html";
  }
});

// loginBtn Functionality
const loginBtn=document.querySelector("#loginBtn");
loginBtn.addEventListener("click",()=>{
    window.location.href="login.html";
})
