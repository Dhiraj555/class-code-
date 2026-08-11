// // script.js
// document.getElementById('signup').addEventListener('submit', function(e) {
//   e.preventDefault();

//   let valid = true;

//   // Name validation
//   const name = document.getElementById('name');
//   const nameError = document.getElementById('nameError');
//   if (name.value.trim() === '') {
//     nameError.textContent = 'Name is required';
//     valid = false;
//   } else {
//     nameError.textContent = '';
//   }

//   // Email validation
//   const email = document.getElementById('email');
//   const emailError = document.getElementById('emailError');
//   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailPattern.test(email.value)) {
//     emailError.textContent = 'Enter a valid email';
//     valid = false;
//   } else {
//     emailError.textContent = '';
//   }

//   // Password validation
//   const password = document.getElementById('password');
//   const passwordError = document.getElementById('passwordError');
//   if (password.value.length < 6) {
//     passwordError.textContent = 'Password must be at least 6 characters';
//     valid = false;
//   } else {
//     passwordError.textContent = '';
//   }

//   if (valid) {
//     alert('Form submitted successfully!');
//     this.reset();
//   }
// });

document.getElementById("signup").addEventListener('submit',function(e){
    e.preventDefault();

    let valid = true;

    const name = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if(name.value.trim()===''){
        nameError.textContent = 'Name is Requied';
        valid=false;
    }
    else{
        nameError.textContent='';
    }

    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        emailError.textContent = 'Enter the valied email'
        valid = false
    }else{
        emailError.textContent=""
    }

    const password = document.getElementById('password');
    const passwordError = document.getElementById('passwordError')
    if(password.value.length < 6){
        passwordError.textContent = 'passwords must be 6 charectors'
        valid = false
    }
    else{
        passwordError.textContent=''
        }

        if(valid){
            alert('Succefully Submited!')
            this.reset();
        }

})
