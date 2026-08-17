const form=document.getElementById('studentForm');
function err(id,msg){document.getElementById(id).textContent=msg}
function mark(el,ok){if(!el)return;el.classList.remove('invalid','valid');el.classList.add(ok?'valid':'invalid')}
function nameOK(v){return /^[A-Za-z ]{2,40}$/.test(v.trim())}
function validate(){let ok=true;
const roll=document.getElementById('rollNo');if(!/^[A-Za-z0-9-]{2,15}$/.test(roll.value.trim())){err('rollNoError','Enter a valid roll number.');mark(roll,false);ok=false}else{err('rollNoError','');mark(roll,true)}
const first=document.getElementById('firstName');if(!nameOK(first.value)){err('firstNameError','Enter a valid first name.');mark(first,false);ok=false}else{err('firstNameError','');mark(first,true)}
const last=document.getElementById('lastName');if(!nameOK(last.value)){err('lastNameError','Enter a valid last name.');mark(last,false);ok=false}else{err('lastNameError','');mark(last,true)}
const father=document.getElementById('fatherName');if(!nameOK(father.value)){err('fatherNameError',"Enter a valid father's name.");mark(father,false);ok=false}else{err('fatherNameError','');mark(father,true)}
const dob=document.getElementById('dob');if(!dob.value){err('dobError','Select your date of birth.');mark(dob,false);ok=false}else{const d=new Date(dob.value+'T00:00:00'),t=new Date();t.setHours(0,0,0,0);if(d>t){err('dobError','Date cannot be in the future.');mark(dob,false);ok=false}else{err('dobError','');mark(dob,true)}}
const mobile=document.getElementById('mobile');if(!/^[6-9][0-9]{9}$/.test(mobile.value.trim())){err('mobileError','Enter a valid 10-digit mobile number.');mark(mobile,false);ok=false}else{err('mobileError','');mark(mobile,true)}
const email=document.getElementById('email');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){err('emailError','Enter a valid email address.');mark(email,false);ok=false}else{err('emailError','');mark(email,true)}
const pass=document.getElementById('password');if(!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/.test(pass.value)){err('passwordError','Use 8+ characters with letter, number and special character.');mark(pass,false);ok=false}else{err('passwordError','');mark(pass,true)}
const gender=document.querySelector('input[name="gender"]:checked');err('genderError',gender?'':'Select gender.');if(!gender)ok=false;
const deps=document.querySelectorAll('input[name="department"]:checked');err('departmentError',deps.length?'':'Select a department.');if(!deps.length)ok=false;
const course=document.getElementById('course');if(!course.value){err('courseError','Select a course.');mark(course,false);ok=false}else{err('courseError','');mark(course,true)}
const photo=document.getElementById('studentPhoto');if(!photo.files.length){err('photoError','Upload a JPG or PNG photo.');ok=false}else{const f=photo.files[0];if(!['image/jpeg','image/png'].includes(f.type)){err('photoError','Only JPG and PNG files are allowed.');ok=false}else if(f.size>2*1024*1024){err('photoError','Photo must be 2 MB or smaller.');ok=false}else err('photoError','')}
const city=document.getElementById('city');if(!nameOK(city.value)){err('cityError','Enter a valid city name.');mark(city,false);ok=false}else{err('cityError','');mark(city,true)}
const address=document.getElementById('address');if(address.value.trim().length<10){err('addressError','Address must contain at least 10 characters.');mark(address,false);ok=false}else{err('addressError','');mark(address,true)}
return ok}
function clearValidation(){document.querySelectorAll('.invalid,.valid').forEach(e=>e.classList.remove('invalid','valid'));document.querySelectorAll('.error').forEach(e=>e.textContent='')}
form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('successMessage').textContent='';if(validate()){document.getElementById('successMessage').textContent='Registration successful! All details are valid.';setTimeout(()=>{form.reset();clearValidation()},1200)}});
document.getElementById('resetButton').addEventListener('click',()=>setTimeout(()=>{clearValidation();document.getElementById('successMessage').textContent=''},0));
