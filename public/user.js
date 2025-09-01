document.getElementById('getPayments').addEventListener('click', getPayments);
document.getElementById('getPaymentById').addEventListener('click', getPaymentById);
document.getElementById('addPayment').addEventListener('click', showAddPaymentForm);

function getPayments() {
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
                <button onclick="deletePayment(${payment.id})">Delete</button>
                `;
                ul.appendChild(li);
            });
            content.appendChild(ul);
        })
        .catch(error => console.log('Error at frontend while displaying'));
}

function getPaymentById() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <form  id = 'id-form'>
        <label for="getid">Payment Id</label>
        <input type="number" id="gettingid" name="getid" required>
        <button type="submit">Get</button>
        </form>`
    document.getElementById('id-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const id = document.getElementById('gettingid').value;

        fetch(`/user/payments/${id}`)
            .then(response => response.json())
            .then(payment => {
                const content = document.getElementById('content');
                content.innerHTML = `
                <strong>customer_id:</strong> ${payment.customer_id} <br>
                <strong>amount:</strong> ${payment.amount} <br>
                <strong>payment_date:</strong> ${payment.payment_date} <br>
                <strong>payment_method:</strong> ${payment.payment_method} <br>
                <strong>status:</strong> ${payment.status} <br>
                <strong>card_type:</strong> ${payment.card_type} <br>
                <button onclick="deletePayment(${payment.id})">Delete</button>
                `;
            })
            .catch(error => console.error('Error:', error));

    })
}

// id|customer_id|amount|payment_date|payment_method|status|invoice_number|transaction_id|card_type|card_number
function showAddPaymentForm() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <form id="form">
            <label for="customer_id">customer ID:</label>
            <input type="text" id="cid" name="customer_id" required>

            <label for="amount">amount:</label>
            <input type="text" id="amt" name="amount" required>

            <label for="payment_date">payment Date:</label>
            <input type="date" id="pd" name="payment_date" required>

            <label for="payment_method">payment method:</label>
            <input type="text" id="pm" name="payment_method" required>

            <label for="status">Status:</label>
            <input type="text" id="status" name="status" required>

            <label for="invoice_number">invoice number:</label>
            <input type="text" id="in" name="invoice_number" required>

            <label for="transaction_id">transaction Id:</label>
            <input type="text" id="ti" name="transaction_id" required>

            <label for="card_type">card_type:</label>
            <input type="text" id="ct" name="card_type" required>

            <label for="card_number">card_number:</label>
            <input type="number" id="cn" name="card_number" required>

            <button type="submit">Submit</button>
        </form>
    `;

    document.getElementById('form').addEventListener('submit', function (e) {
        e.preventDefault();
        const payment = {
            customer_id: document.getElementById('cid').value,
            amount: document.getElementById('amt').value,
            payment_date: document.getElementById('pd').value,
            payment_method: document.getElementById('pm').value,
            status: document.getElementById('status').value,
            invoice_number: document.getElementById('in').value,
            transaction_id: document.getElementById('ti').value,
            card_type: document.getElementById('ct').value,
            card_number: document.getElementById('cn').value
        };
        content.innerHTML = '';
        content.innerHTML = '<h2 id="center">successfully posted👍</h2>';

        fetch('/user/payments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payment)
        })
            .then(response => response.json()).catch(error => console.log('Error=', error.message));
    });
}


function deletePayment(id) {
    fetch(`/user/payments/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            getPayments();
        })
        .catch(error => console.error('Error:', error));
}
// Auto-suggestion feature for customer names
window.onload = function () {
    const searchBox = document.getElementById("searchBox");
    const suggestionsDiv = document.getElementById("suggestions");
    let timeout = null;

    searchBox.addEventListener("input", () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            const query = searchBox.value.trim();
            if (!query) {
                suggestionsDiv.innerHTML = "";
                return;
            }

            fetch(`/search?q=${query}`)
                .then(res => res.json())
                .then(data => {
                    suggestionsDiv.innerHTML = "";
                    data.forEach(name => {
                        const div = document.createElement("div");
                        div.textContent = name;
                        div.onclick = () => {
                            searchBox.value = name;
                            suggestionsDiv.innerHTML = "";
                        };
                        suggestionsDiv.appendChild(div);
                    });
                });
        }, 300); // debounce
    });
};