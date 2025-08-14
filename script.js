let sidebar = document.getElementById('slidingPage');
let openbar = document.getElementById('open');
let closebar = document.getElementById('cancel');

openbar.onclick = () => {
  sidebar.classList.add('active');
};

closebar.onclick = () => {
  sidebar.classList.remove('active');
};



let loginPage = document.getElementById('login-page')

loginPage.onclick = () => {

window.open("login.html", "")
}

