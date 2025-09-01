const db = require('../database/signupdatabase');

exports.getAllPayment = (callback) => {
    db.query('SELECT * FROM payments', callback);
};

exports.getPaymentById = (id, callback) => {
    db.query('SELECT * FROM payments WHERE id = ?', [id], (err, result) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, result[0]);
    });
};

exports.getPaymentSummary = (callback) => {
    db.query(
        'SELECT payment_method,COUNT(*) AS number_of_payments FROM payments GROUP BY payment_method ', callback
    );
}

exports.addAdmin = (admin , callback) => {
    const {email , password} = admin;
    db.query(`insert into admin (email , password) value (?,?)`,[email , password], callback);
}

exports.addpayment = (payment, callback) => {
    const { customer_id, amount, payment_date, payment_method, status, invoice_number, transaction_id, card_type, card_number } = payment;
    db.query(
        'INSERT INTO payments (customer_id,amount,payment_date,payment_method,status,invoice_number,transaction_id,card_type,card_number) VALUES (?, ?, ?, ?, ?, ?, ?,?,?)', [customer_id, amount, payment_date, payment_method, status, invoice_number, transaction_id, card_type, card_number],
        callback
    );
};

exports.deletePayment = (id, callback) => {
    db.query('DELETE FROM payments WHERE id = ?', [id], callback);
  };

exports.getAllUsers = (callback)=>{
    db.query(' select * from users' , callback);
}
exports.getAlladmins = (callback)=>{
    db.query(' select * from admin' , callback);
}

exports.getUserById = (id, callback)=>{
    db.query(' select * from users where id =?', [id], callback);
}

exports.updateUser = (id, user, callback)=>{
    db.query('UPDATE users SET email =?, password =? WHERE id =?', [user.email, user.password, id], callback);
}

exports.getAdminById = (id, callback)=>{
    db.query(' select * from admin where id =?', [id], callback);
}

exports.updateAdmin = (id, admin, callback)=>{
    db.query('UPDATE admin SET email =?, password =? WHERE id =?', [admin.email, admin.password, id], callback);
}

exports.deleteUser = (id, callback)=>{
    db.query('DELETE FROM users WHERE id =?', [id], callback);
}

exports.deleteAdmin = (id, callback)=>{
    db.query('DELETE FROM admin WHERE id =?', [id], callback);
}