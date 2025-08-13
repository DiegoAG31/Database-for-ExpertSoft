import { loadClientsToDatabase } from "./load_clients.js";
import { loadTransactionsToDatabase } from "./load_transactions.js";
import { loadInvoicesToDatabase } from "./load_invoices.js";

// This function calls each of the functions to load all the data massively into the database with a single command.
(async () => {
    try {
        console.log('🚀 Starting seeders...');

        await loadClientsToDatabase()
        await loadTransactionsToDatabase()
        await loadInvoicesToDatabase()

        console.log('✅ All seeders executed successfully.');
    } catch (error) {
        console.error('❌ Error executing seeders:', error.message);
    } finally {
        process.exit();
    }
})()