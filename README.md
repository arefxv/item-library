# Item Library 

A Node.js + Express + MongoDB application for managing authors, books, and products.  
This project demonstrates the use of **Mongoose** models, controllers, and routes for CRUD operations and data aggregation.

---

## Project Structure

```bash
item-library/
│
├── controllers/
│ ├── book-controller.js # Logic for authors and books
│ └── product-controller.js # Logic for products and analysis
│
├── database/
│ └── db.js # MongoDB connection
│
├── models/
│ ├── Author.js
│ ├── Book.js
│ └── Product.js
│
├── routes/
│ ├── book-routes.js
│ └── product-routes.js
│
├── server.js # Main server file
├── .env # Environment variables (MONGO_URI, PORT)
└── package.json
```


---

## Features
- **Authors & Books**
  - Add an author
  - Add a book
  - Get book details with populated author info
- **Products**
  - Insert sample products
  - Get product stats (average price, count per category)
  - Get product analysis for electronics

---

## Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB & Mongoose**
- **Dotenv**

---

## Installation
```bash
# Clone the repository
git clone https://github.com/arefxv/item-library.git

# Navigate into the project
cd item-library

# Install dependencies
npm install
```

## Environment Variables

Create a `.env` file in the project root and add:

```ini
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<dbname>
PORT=5000
```

## Usage
```bash
# Start the server
npm start
```

## API Endpoints

| Method | Endpoint                  | Description                     |
| ------ | ------------------------- | ------------------------------- |
| POST   | `/reference/add-author`   | Add a new author                |
| POST   | `/reference/add-book`     | Add a new book                  |
| GET    | `/reference/get-book/:id` | Get book by ID with author info |

## Products

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| POST   | `/products/add`      | Insert sample products   |
| GET    | `/products/stats`    | Get stats for products   |
| GET    | `/products/analysis` | Get electronics analysis |

## Example Sample Product Insertion

```bash
POST /products/add
```

Will insert:

* Laptop

* Smartphone

* Headphones

* Running Shoes

* Novel
  