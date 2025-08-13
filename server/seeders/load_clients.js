/*Is responsible for loading clients into the database*/
import fs from 'fs'; // It is the one that allows me to read files
import path from 'path'; // Library that shows the current path
import csv from 'csv-parser'; // Library that facilitates reading csv files
import { pool } from "../connection_db.js"

// Function that takes the CSV file and loads the data within the file into the database
export async function loadClientsToDatabase() {

    const fileRoute = path.resolve('server/data/01_clients.csv');
    const clients = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(fileRoute)
            .pipe(csv())
            .on("data", (row) => {
                clients.push([
                    row.client_id,
                    row.client_name,
                    row.identification,
                    row.address,
                    row.phone,
                    row.email
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO clients (client_id,client_name,identification,address,phone,email) VALUES ?';
                    const [result] = await pool.query(sql, [clients]);

                    console.log(`${result.affectedRows} clients was inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('Error to insert clients:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error to read the csv file of clients:', err.message);
                reject(err);
            });
    });
}