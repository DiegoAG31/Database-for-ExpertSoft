#  Database for expertsoft

This is a financial records system for the company Expertsoft that allows you to manage clients, transactions and invoices. The backend is built with **Node.js** and **Express**, the database is managed with **MySQL**, and the frontend is located inside the `app` folder.

---

## 🚀 Technologies used

- Node.js
- Express.js
- MySQL
- HTML, CSS, JavaScript (Frontend)
- csv-parser (para cargar datos desde archivos CSV)
- vite

---

## 📁 Project structure
```bash
ExpertSoft/
│
├── docs/ # Documentation
│       ...
├── app/ # Frontend 
│       ...
├── server/ # Backend
│       ...
├── index.html 
├── .env # Environment variables
├── .gitignore
└── README.md
```

## 📦 Instalation

1. Clone the repository:

```bash
git clone https://github.com/jcomte23/biblioteca-easy.git
cd ExpertSoft
```
2. Install dependencies:

```bash
npm install
```

3. Create and config the file .env:

```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=db_name
DB_PORT=3306
```

4. Initialize the backend:
```bash
node server/index.js
```

5. Initialize the frontend:
```bash
npm run dev
```

Diego Ariza Gomez
Clan Sierra
Diegoag3107@gmail.com