/*Is responsible for loading invoices into the database*/
import fs from 'fs'; // It is the one that allows me to read files
import path from 'path'; // Library that shows the current path
import csv from 'csv-parser'; // Library that facilitates reading csv files
import { pool } from "../connection_db.js"

// Function that takes the CSV file and loads the data within the file into the database
export async function loadInvoicesToDatabase() {

    const fileRoute = path.resolve('server/data/03_invoices.csv');
    const invoices = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(fileRoute)
            .pipe(csv())
            .on("data", (row) => {
                invoices.push([
                    row.invoice_id,
                    row.platform,
                    row.billing_period,
                    row.invoiced_amount,
                    row.paid_amount,
                    row.transaction_id
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO invoices (invoice_id,platform,billing_period,invoiced_amount,paid_amount,transaction_id) VALUES ?';
                    const [result] = await pool.query(sql, [invoices]);

                    console.log(`${result.affectedRows} invoices was inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('Error to insert invoices:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error to read the csv file of invoices:', err.message);
                reject(err);
            });
    });
}