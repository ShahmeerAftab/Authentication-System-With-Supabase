// Supabase Initialization
const supabaseUrl = "https://mpbqrwvhmxjutchxziqk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wYnFyd3ZobXhqdXRjaHh6aXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2MTU4NzUsImV4cCI6MjA3MjE5MTg3NX0.scsp-EZPpO-RR7KIZMwAwStSEA0JNems6a-acpW9dr8";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
console.log(supabase);

// SignUp Button Functionality
const signupForm = document.querySelector("#signup-form");

// Set Default Behavior
signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Access Elements With DOM

  // Name Input
  const name = document.querySelector("#name").value;
  console.log(name);

  // Email Input
  const email = document.querySelector("#email").value;
  console.log(email);

  // Password Input
  const password = document.querySelector("#password").value;
  console.log(password);

  // Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "http://127.0.0.1:5501/login.html",
      data: {
        name: name,
      },
    },
  });

  if (authError) {
    console.log(authError.message);
  } else {
    console.log(authData);
  }

  // Insert Data
  const { data: insertData, error: insertError } = await supabase
    .from("Users Data")
    .insert({ name: name, email: email, password: password });
  if (authError) {
    console.log(insertError.message);
  } else {
    console.log("Insert Successful:", insertData);
    alert("Insert Successful, Please Confirm your email");
  }
});

//   Login Usrs
const loginBtn = document.querySelector("#loginBtn");

loginBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});
