import cors from "cors"
import express from "express"
import { pool } from "./connection_db.js"

const app = express()
app.use(cors())
app.use(express.json()) // Allows Express to automatically interpret the JSON body when you receive a POST or PUT request.

// Get method that brings all the invoice information from the database
app.get('/invoices', async (req, res) => {
    try {
        const [rows] = await pool.query(`
        SELECT 
            i.invoice_id,
            c.client_name,
            t.transaction_amount,
            t.transaction_status,
            i.invoiced_amount,
            i.paid_amount,
            i.platform,
            i.billing_period,
            t.transaction_date_time as transaction_date
        FROM
            invoices i
                LEFT JOIN
            transactions t ON i.transaction_id = t.transaction_id
                LEFT JOIN
            clients c ON t.client_id = c.client_id
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get method that retrieves information from an invoice selected by ID from the database.
app.get('/invoices/:invoice_id', async (req, res) => {
    try {
        const { invoice_id } = req.params

        const [rows] = await pool.query(`
        SELECT 
            i.invoice_id,
            c.client_name,
            t.transaction_amount,
            t.transaction_status,
            i.invoiced_amount,
            i.paid_amount,
            i.platform,
            i.billing_period,
            t.transaction_date_time as transaction_date
        FROM
            invoices i
                LEFT JOIN
            transactions t ON i.transaction_id = t.transaction_id
                LEFT JOIN
            clients c ON t.client_id = c.client_id WHERE i.invoice_id = ?
        `, [invoice_id]);

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Post method that creates data on invoices
app.post('/invoices', async (req, res) => {
    try {
        const {
            invoice_id,
            platform,
            billing_period,
            invoiced_amount,
            paid_amount,
            transaction_id
        } = req.body

        const query = `
        INSERT INTO invoices 
        (invoice_id, platform, billing_period, invoiced_amount, paid_amount, transaction_id)
        VALUES (?, ?, ?, ?, ?, ?)
        `
        const values = [
            invoice_id,
            platform,
            billing_period,
            invoiced_amount,
            paid_amount,
            transaction_id
        ]

        const [result] = await pool.query(query, values)

        res.status(201).json({
            message: "Invoice added successfully"
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

// Put method that updates the data of an invoice, selecting it by ID
app.put('/invoices/:invoice_id', async (req, res) => {
    try {
        const { invoice_id } = req.params

        const {
            platform,
            billing_period,
            invoiced_amount,
            paid_amount,
            transaction_id
        } = req.body

        const query = `
        UPDATE invoices SET 
            platform = ?,
            billing_period = ?,
            invoiced_amount = ?,
            paid_amount = ?,
            transaction_id = ?
        WHERE invoice_id = ?
        `
        const values = [
            platform,
            billing_period,
            invoiced_amount,
            paid_amount,
            transaction_id,
            invoice_id
        ]

        const [result] = await pool.query(query, values)

        if (result.affectedRows != 0) {
            return res.json({ message: "Invoice updated!" })
        }
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

// Delete method that removes an item from the invoices, selected by ID
app.delete('/invoices/:invoice_id', async (req, res) => {
    try {
        const { invoice_id } = req.params

        const query = `
        DELETE FROM invoices WHERE invoice_id = ?
        `
        const values = [
            invoice_id
        ]

        const [result] = await pool.query(query, values)

        if (result.affectedRows != 0) {
            return res.json({ message: "Invoice eliminated successfully" })
        }
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

// get method that brings the information of the total paid by each client
app.get('/invoices-total-paid', async (req,res) => {
    try {
        const [rows] = await pool.query(`
        SELECT 
            c.client_id,
            c.client_name,
            SUM(i.paid_amount) AS total_pagado
        FROM clients c
        LEFT JOIN transactions t ON c.client_id = t.client_id
        LEFT JOIN invoices i ON t.transaction_id = i.transaction_id
        GROUP BY c.client_id, c.client_name
        ORDER BY total_pagado DESC;
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get method that identifies invoices that have not yet been fully paid along with the customer and the transaction.
app.get('/invoices-pending', async (req,res) => {
    try {
        const [rows] = await pool.query(`
        SELECT 
            i.invoice_id,
            i.invoiced_amount,
            i.paid_amount,
            c.client_name,
            t.transaction_id
        FROM invoices i
        INNER JOIN transactions t ON i.transaction_id = t.transaction_id
        INNER JOIN clients c ON t.client_id = c.client_id
        WHERE i.paid_amount < i.invoiced_amount
        ORDER BY c.client_name, i.invoice_id
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// Get method that generates a list of transactions filtered by the platform where the payment was made.
app.get('/invoices-transaction-list/:platform', async (req,res) => {
    try {
        const { platform } = req.params;
        const [rows] = await pool.query(`
        SELECT 
            i.platform,
            c.client_id,
            c.client_name,
            t.transaction_id,
            t.transaction_date_time,
            t.transaction_amount,
            i.invoice_id,
            i.invoiced_amount,
            i.paid_amount
        FROM invoices i
        INNER JOIN transactions t ON i.transaction_id = t.transaction_id
        INNER JOIN clients c ON t.client_id = c.client_id
        WHERE i.platform = ?  
        ORDER BY t.transaction_date_time DESC
        `, [platform]);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//Start the server when all is ready
app.listen(3000, () => {
    console.log("Server is running in http://localhost:3000");
})