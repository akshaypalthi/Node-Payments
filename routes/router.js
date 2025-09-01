const express = require('express');
const db = require('../database/signupdatabase');
const router = express.Router();
const controller = require('../controller/controller');
const path = require('path');

router.post('/signup', (req, res) => {
    const { email, password, userType } = req.body;

    const query = 'INSERT INTO users (email, password) VALUES (?, ?)';
    db.query(query, [email, password, userType], (err, result) => {
        if (err) {
            console.error('Error inserting user into database:', err);
            return res.status(500).send('Error during signup');
        }
        res.redirect('/');
    });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Error querying the database:', err);
            return res.status(500).send('Error during login');
        }
        if (results.length === 0) {
            return res.status(401).send('Invalid credentials');
        }
        const user = results[0];
        if (password === user.password) {
            // res.sendFile(path.join(__dirname, '..', 'public', 'user.html'));
            return res.status(200).send('Login successful');
        } else {
            res.status(401).send('Invalid credentials');
        }
    });
});

router.post('/admin-login', (req, res) => {
    // res.send("admin route edhi");
    const { email, password } = req.body;    
    const query = 'SELECT * FROM admin WHERE email =?';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Error querying the database:', err);
            return res.status(500).send('Error during login');
        }        
        if (results.length === 0) {
            return res.status(401).send('Invalid credentials');
        }        
        const user = results[0];
        if (password === user.password) {
            // res.sendFile(path.join(__dirname, '..', 'public', 'admin.html'));
            return res.status(200).send('Login successful');
        } else {
            res.status(401).send('Invalid credentials');
        }
    });
})
router.get('/get/users', controller.getAllUsers);
router.get('/get/admins', controller.getAlladmins);
router.get('/get/user/:id', controller.getUserById);
router.post('/update/user/:id' , controller.updateUser);
router.get('/get/admin/:id' , controller.getAdminById);
router.post('/update/admin/:id' , controller.updateAdmin);
router.delete('/delete/user/:id' , controller.deleteUser);
router.delete('/delete/admin/:id' , controller.deleteAdmin);

router.get('/admin/summary' , controller.getPaymentSummary);
router.post('/admin/add' , controller.addadmin);
router.get('/user/payments' , controller.getAllPayment);
router.get('/user/payments/:id', controller.getPaymentById);
router.post('/user/payments', controller.addpayment);
router.delete('/user/payments/:id', controller.deletePayment);

module.exports = router;