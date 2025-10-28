let email=document.querySelector('#email');
let password= document.querySelector('#password');
let form=document.querySelector('form')

form.addEventListener('submit',function(evt){
    evt.preventDefault();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
emailRegex.test(email.value);
let emailans= emailRegex.test(email.value);
let passans=  passwordRegex.test(password.value)
if(!emailans)
    {document.querySelector('.emailError').textContent='Incorrect email';
    document.querySelector('.emailError').style.marginBottom='10px';
    document.querySelector('.emailError').style.color='red';
    }
else
    document.querySelector('.emailError').textContent='';
if(!passans)
{
    document.querySelector('.passError').textContent=' Wrong Password';
    document.querySelector('.passError').style.marginBottom='10px';
    document.querySelector('.passError').style.color='red';
}
});
