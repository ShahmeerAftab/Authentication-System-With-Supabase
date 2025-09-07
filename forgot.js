// Supabase Initialization
const supabaseUrl = "https://mpbqrwvhmxjutchxziqk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wYnFyd3ZobXhqdXRjaHh6aXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2MTU4NzUsImV4cCI6MjA3MjE5MTg3NX0.scsp-EZPpO-RR7KIZMwAwStSEA0JNems6a-acpW9dr8";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
console.log(supabase);

// Forgot Form Event
const forgotForm = document.querySelector("#forgot-form");
forgotForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Access Email Input
  const email = document.querySelector("#email").value;

  //    Supabase API
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
  redirectTo: 'http://127.0.0.1:5501/reset.html',
})

if (error) {
    console.log(error.message); 
} else {
    console.log(data);
}
});

// loginLink Functionality
const loginLink=document.querySelector("#loginLink");
loginLink.addEventListener("click",()=>{
    window.location.href="login.html";
})
