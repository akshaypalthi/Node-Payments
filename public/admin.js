function editPayment(id, type) {
    const user = document.getElementById('modifyuser');
    const admin = document.getElementById('modifyadmin');
    // user.style.display = 'none';
    // admin.style.display = 'none';
    if (type === 'user') {
        user.innerHTML = '';
        user.style.display = 'block';
        user.innerHTML = `<form id="user" class="user">
                        <input type="email" id="mod-email" class="modifyy" placeholder="Gmail" required><br>
                        <input type="password" id="mod-pass" class="modifyy" placeholder="Enter new password" required><br>
                        <button type="submit">update</button>
                    </form>`

        fetch(`/get/user/${id}`).then(response => response.json())
            .then(data => {
                // console.log(data);
                if (data && data.email) {
                    document.getElementById('mod-email').value = data.email;
                } else {
                    console.error('Invalid data received:', data);
                }
            })
        document.getElementById('user').addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('mod-email').value;
            const password = document.getElementById('mod-pass').value;
            fetch(`/update/user/${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            })
            user.style.display = 'none';
            alert('User updated successfully');
        })


    }
    else if (type === 'admin') {
        admin.innerHTML = '';
        admin.style.display = 'block';
        admin.innerHTML = `<form id="user" class="user">
        <input type="email" id="mod-email" class="modifyy" placeholder="Gmail" required><br>
        <input type="password" id="mod-pass" class="modifyy" placeholder="Enter new password" required><br>
        <button type="submit">update</button>
    </form>`
        fetch(`/get/admin/${id}`).then(response => response.json())
            .then(data => {
                // console.log(data);
                if (data && data.email) {
                    document.getElementById('mod-email').value = data.email;
                } else {
                    console.error('Invalid data received:', data);
                }
            })
        document.getElementById('user').addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('mod-email').value;
            const password = document.getElementById('mod-pass').value;
            fetch(`/update/admin/${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            })
            admin.style.display = 'none';
            alert('Admin updated successfully');
        })

    }
}

function deletePayment(id, table) {
    const confirmed = confirm(`Are you sure you want to delete ${table} record?`);
    if (confirmed) {
        if (table === 'user') {
            fetch(`/delete/user/${id}`, {
                method: 'DELETE'
            }).then(() => {
                location.reload();
            })
                .catch(error => {
                    console.error('Error during deletion:', error);
                });
        } else if (table === 'admin') {
            fetch(`/delete/admin/${id}`, {
                method: 'DELETE'
            }).then(() => {
                location.reload();
            })
                .catch(error => {
                    console.error('Error during deletion:', error);
                });
        }
    }
}

function remove (id) {
    fetch(`/user/payments/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            location.reload();
        })
        .catch(error => console.error('Error:', error));
}

document.addEventListener('DOMContentLoaded', function () {
    const usersBtn = document.getElementById('users-btn');
    const adminBtn = document.getElementById('admin-btn');
    const paymentSummaryBtn = document.getElementById('payment-summary-btn');
    const allPaymentsBtn = document.getElementById('all-payments-btn');
    const addAdminBtn = document.getElementById('add-admin-btn');

    const usersContent = document.getElementById('users-content');
    const adminContent = document.getElementById('admin-content');
    const paymentSummaryContent = document.getElementById('payment-summary-content');
    const allPaymentsContent = document.getElementById('all-payments-content');
    const addAdminContent = document.getElementById('add-admin-content');

    function hideAllSections() {
        usersContent.classList.remove('active');
        adminContent.classList.remove('active');
        paymentSummaryContent.classList.remove('active');
        allPaymentsContent.classList.remove('active');
        addAdminContent.classList.remove('active');
    }

    usersBtn.addEventListener('click', function userload() {
        hideAllSections();
        usersContent.classList.add('active');
        fetch('/get/users')
            .then(response => response.json())
            .then(users => {
                const userList = document.getElementById('class-list');
                userList.innerHTML = '';
                const ul = document.createElement('ul');
                ul.id = 'user-list';
                users.forEach(user => {
                    const li = document.createElement('li');
                    li.innerHTML =
                        `
                        <span class="user-name"> ${user.email}</span>
                            <button class="edit-btn"  onclick="editPayment(${user.id} , 'user')">Edit</button>
                            <button class="delete-btn" onclick="deletePayment(${user.id} , 'user')">Delete</button>
                `
                    ul.appendChild(li);
                });
                userList.appendChild(ul);
            })
            .catch(error => console.error('Error fetching user data:', error));
    });

    adminBtn.addEventListener('click', function adminload() {
        hideAllSections();
        adminContent.classList.add('active');
        fetch('/get/admins')
            .then(response => response.json())
            .then(admin => {
                const adminList = document.getElementById('Admin-list');
                adminList.innerHTML = '';
                const ul = document.createElement('ul');
                ul.id = 'user-list';
                admin.forEach(admin => {
                    const li = document.createElement('li');
                    li.innerHTML =
                        `
                        <span class="user-name"> ${admin.email}</span>
                            <button class="edit-btn"  onclick="editPayment(${admin.id} , 'admin')">Edit</button>
                            <button class="delete-btn" onclick="deletePayment(${admin.id} , 'admin')">Delete</button>
                `
                    ul.appendChild(li);
                });
                adminList.appendChild(ul);
            })
            .catch(error => console.error('Error fetching user data:', error));
    });

    paymentSummaryBtn.addEventListener('click', function () {
        hideAllSections();
        paymentSummaryContent.classList.add('active');
        fetch('/admin/summary')
            .then(response => response.json())
            .then(data => {
                const tbody = document.getElementById(`summary-table`);
                tbody.innerHTML = '';
                data.forEach(payment => {
                    const row = `
                            <tr>
                                <td>${payment.payment_method}</td>
                                <td>${payment.number_of_payments}</td>
                            </tr>
                        `;

                    tbody.insertAdjacentHTML('beforeend', row);
                });
            })
            .catch(error => console.error(`Error fetching payment summary:`, error));

    });

    allPaymentsBtn.addEventListener('click', function () {
        hideAllSections();
        allPaymentsContent.classList.add('active');
        fetch('/user/payments')
            .then(response => response.json())
            .then(data => {
                const content = document.getElementById('content');
                content.innerHTML = '';
                const ul = document.createElement('ul');


                data.forEach(payment => {
                    const li = document.createElement('li');
                    li.innerHTML = `
                <strong>customer_id:</strong> ${payment.customer_id} <br>
                <strong>amount:</strong> ${payment.amount} <br>
                <strong>payment_date:</strong> ${payment.payment_date} <br>
                <strong>payment_method:</strong> ${payment.payment_method} <br>
                <strong>status:</strong> ${payment.status} <br>
                <strong>card_type:</strong> ${payment.card_type} <br>
                <button onclick="remove(${payment.id})">Delete</button>
                `;
                    ul.appendChild(li);
                });
                content.appendChild(ul);
            })
            .catch(error => console.log('Error at frontend while displaying'));
    });

    addAdminBtn.addEventListener('click', function () {
        hideAllSections();
        addAdminContent.classList.add('active');
        document.getElementById('content-add').innerHTML = `
           <form id="add-admin-form">
            <input type="email" id="add-admin-email" placeholder="Email" required>
            <input type="password" id="add-admin-pass" placeholder="password" required>
            <button type="submit">Add Admin</button>
           </form>
        `;

        document.getElementById('add-admin-form').addEventListener('submit', function (event) {
            event.preventDefault();
            const email = document.getElementById('add-admin-email').value;
            const password = document.getElementById('add-admin-pass').value;
            fetch('/admin/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            }).then(response => response.json()).catch(error => console.error('Error adding admin:', error));

            document.getElementById('content-add').innerHTML = '';
            document.getElementById('content-add').innerHTML = '<h2 id="center">new admin created-👍</h2>'
        });
    });
});

