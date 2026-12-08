const email=document.getElementById("email");
const emailError=document.getElementById("emailError");
email.addEventListener("input",function(){
    if(email.value.trim()==="")
    {
emailError.textContent="Please Enter Email";
emailError.style.color="red";
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
emailError.textContent="Please Enter Valid Email";
emailError.style.color="red";
    }
    else{
        emailError.textContent="";
    }
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

// 3. Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});