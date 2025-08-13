/*Is responsible for loading transactions into the database*/
import fs from 'fs'; // It is the one that allows me to read files
import path from 'path'; // Library that shows the current path
import csv from 'csv-parser'; // Library that facilitates reading csv files
import { pool } from "../connection_db.js"

// Function that takes the CSV file and loads the data within the file into the database
export async function loadTransactionsToDatabase() {

    const fileRoute = path.resolve('server/data/02_transactions.csv');
    const transactions = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(fileRoute)
            .pipe(csv())
            .on("data", (row) => {
                transactions.push([
                    row.transaction_id,
                    row.transaction_date_time,
                    row.transaction_amount,
                    row.transaction_status,
                    row.transaction_type,
                    row.client_id
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO transactions (transaction_id,transaction_date_time,transaction_amount,transaction_status,transaction_type,client_id) VALUES ?';
                    const [result] = await pool.query(sql, [transactions]);

                    console.log(`${result.affectedRows} transactions was inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('Error to insert transactions:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error to read the csv file of transactions:', err.message);
                reject(err);
            });
    });
}