function logout() {
    localStorage.getItem('loginStatus', false);

    setTimeout(() => {
        window.location.href = "index.html"
    }, 1000);
}

function redirectUser() {
    var userStatus = localStorage.getItem("loginStatus");
    if (userStatus == "false") {
        window.location.href = "index.html"

    }

}