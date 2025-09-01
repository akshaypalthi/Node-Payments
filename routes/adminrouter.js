const model = require('../model/model');
const express = require('express');
const router = express.Router();

router.post('/payments', model.addpayment);
router.get('/payments', model.getAllPayment);
router.get('/payments/:id', model.getPaymentById);
router.delete('/payments/:id', model.deletePayment);