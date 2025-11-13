function handleContact(e){
e.preventDefault();
const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
const message = document.getElementById('message').value.trim();
const status = document.getElementById('formStatus');
// Simple client-side "send" simulation — replace with your API (Formspree, Netlify Forms, AWS Lambda, etc.)
status.textContent = 'Sending...';
setTimeout(()=>{
status.textContent = `Thanks ${name}! I'll get back to you at ${email}.`;
e.target.reset();
}, 800);
}


// Small DOM helper for year (already used in footer template string fallback)
document.addEventListener('DOMContentLoaded', ()=>{
const footer = document.querySelector('.site-footer p');
if(footer) footer.textContent = `© ${new Date().getFullYear()} Mohammed Faizan — Built with ❤️`;
});