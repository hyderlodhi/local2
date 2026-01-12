var userEmail = document.getElementById('email');
var userPassword = document.getElementById('password');

var userArray = [
    {
        email: "hyderlodhi@gmail.com",
        password: "hyder123"
    },
    {
        email: "ali@gmail.com",
        password: "ali123"
    }
];

function showToast(msg) {
    Toastify({
        text: msg,
        className: "info",
        style: {
            background: "linear-gradient(to right, red, red)",
        }
    }).showToast();
}

function login() {
    if (userEmail.value == "") {
        showToast("Please enter email")
    }
    else if (userPassword.value == "") {
        showToast("Please enter password")
    }

    else {
        var userFound = false;
        var userIndex;

        for (var i = 0; i < userArray.length; i++) {
            if (userEmail.value == userArray[i].email) {
                userFound = true;
                userIndex = i;
                break;
            }
        }
        if (userFound == true) {
            if (userPassword.value == userArray[userIndex].password) {

                localStorage.setItem('loginStatus', true);
                localStorage.setItem('userEmail', userEmail.value)

                showToast("Login successfull..")

                setTimeout(() => {
                    window.location.href = "dashboard.html"
                }, 1000)

            }
            else {
                showToast("Password not matched")
            }
        }
        else {
            showToast("User does not exist")
        }
    }
}

function signup() {
    if (userEmail.value == "") {
        showToast("Please enter email")
    }
    else if (userPassword.value == "") {
        showToast("Please enter password")
    }

    else {
        var userFound = false;

        for (var i = 0; i < userArray.length; i++) {
            if (userEmail.value == userArray[i].email) {
                userFound = true;
                userIndex = i;
                break;
            }
        }
        if (userFound == true) {
            showToast("User alredy exists")
        }
        else {
            userArray.push({
                email: userEmail.value,
                password: userPassword.value,
            })

            localStorage.setItem('users', JSON.stringify(userArray))

            showToast('Account created successfully')

        }
    }
}

function setData() {
    var userData = localStorage.getItem('users');
    userData = JSON.parse(userData) || []
    userArray=userData
}
setData()