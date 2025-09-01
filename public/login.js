document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const password = document.getElementById('loginPassword').value;
    const email = document.getElementById('loginEmail').value;
    const regex = /^[\w\.-]+@admin\.com$/;

    if (regex.test(email)) {
        fetch(`/admin-login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                email: email,
                password: password
            })
        })
        .then(response => {
            if (response.ok) {
                window.location.href = '/admin.html';
            } else {
                return response.text().then(text => {
                    alert(text); 
                });
            }
        })
        .catch(error => console.error('Error:', error));
    } else {
        fetch(`/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                email: email,
                password: password
            })
        })
        .then(response => {
            if (response.ok) {
                window.location.href = '/user.html';
            } else {
                return response.text().then(text => {
                    alert(text); 
                });
            }
        })
        .catch(error => console.error('Error:', error));
    }
});
