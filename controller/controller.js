const model = require('../model/model');
exports.getAllPayment = (req, res) => {
    model.getAllPayment((err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        res.send(data);
    });
};

exports.getPaymentSummary = (req , res)=>{
    model.getPaymentSummary((err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        res.send(data);
    });
}

exports.addadmin= (req , res)=>{
    const admin = req.body;
    // alert('admin added successfully');
    model.addAdmin(admin, (err) => {
        if (err) {
            res.status(500).send('Error');
            return;
        }
        res.status(201).send('created successfully');
    });
}

exports.getPaymentById = (req, res) => {
    const id = req.params.id;
    model.getPaymentById(id, (err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        if (!data) {
            res.status(404).send('payment not found');
            return;
        }
        res.send(data);
    });
};

exports.addpayment = (req, res) => {
    const payment = req.body;
    model.addpayment(payment, (err) => {
        if (err) {
            res.status(500).send('Error');
            return;
        }
        res.status(201).send('created successfully');
    });
};

exports.deletePayment = (req, res) => {
    const id = req.params.id;
    model.deletePayment(id, (err, result) => {
        if (err) {
            res.status(500).send('Error deleting ');
            return;
        }
        if (result.affectedRows === 0) {
            res.status(404).send('payment not found');
            return;
        }
        res.send('payment deleted successfully');
    });
};

exports.getAllUsers = (req, res) => {
    model.getAllUsers((err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        res.send(data);
    });
};
exports.getAlladmins = (req, res) => {
    model.getAlladmins((err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        res.send(data);
    });
};

exports.getUserById = (req, res) => {
    const id = req.params.id;
    model.getUserById(id, (err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        if (!data) {
            res.status(404).send('User not found');
            return;
        }
        res.send(data[0]);
    });
}
exports.updateUser = (req , res)=>{
    const id = req.params.id;
    const user = req.body;
    model.updateUser(id, user, (err) => {
        if (err) {
            res.status(500).send('Error updating user');
            return;
        }
        res.send('User updated successfully');
    });
}
exports.getAdminById = (req, res) => {
    const id = req.params.id;
    model.getAdminById(id, (err, data) => {
        if (err) {
            res.status(500).send('Error getting details');
            return;
        }
        if (!data) {
            res.status(404).send('Admin not found');
            return;
        }
        res.send(data[0]);
    });
}
exports.updateAdmin = (req , res)=>{
    const id = req.params.id;
    const admin = req.body;
    model.updateAdmin(id, admin, (err) => {
        if (err) {
            res.status(500).send('Error updating admin');
            return;
        }
        res.send('Admin updated successfully');
    });
}
exports.deleteUser = (req, res) => {
    const id = req.params.id;
    model.deleteUser(id, (err, result) => {
        if (err) {
            res.status(500).send('Error deleting user');
            return;
        }
        if (result.affectedRows === 0) {
            res.status(404).send('User not found');
            return;
        }
        res.send('User deleted successfully');
    });
}

exports.deleteAdmin = (req, res) => {
    const id = req.params.id;
    model.deleteAdmin(id, (err, result) => {
        if (err) {
            res.status(500).send('Error deleting admin');
            return;
        }
        if (result.affectedRows === 0) {
            res.status(404).send('Admin not found');
            return;
        }
        res.send('Admin deleted successfully');
    });
}