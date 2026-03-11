import express from 'express';
import mysql from 'mysql';  
import cors from 'cors'; 
const app = express();
// connect to database

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nodejscrud'
});
app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
    res.json("Hello World")
})
// select all data from database
app.get("/books", (req, res) => {
    const q = "SELECT * FROM books";
    db.query(q, (err, data) => {
      if(err) return res.json(err);
      return res.json(data);
    })
})
// insert data into database
app.post("/books", (req, res) => {
  const q = "INSERT INTO books (`title`, `description`, `cover`) VALUES (?)";
  const values = [
    req.body.title,
    req.body.description,
    req.body.cover
  ];
  db.query(q, [values], (err, data) => {
    if(err) return res.json(err);
    return res.json("Books has been created successfully.");
  })

})
// delete data from database
app.delete("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const q = "DELETE FROM books WHERE id = ?";
  db.query(q, [bookId], (err, data) => {
    if(err) return res.json(err);
    return res.json("Book has been deleted successfully.");
  })
})
// update data in database
app.put("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const q = "UPDATE books SET `title` = ?, `description` = ?, `cover` = ? WHERE id = ?";
  const values = [
    req.body.title,
    req.body.description,
    req.body.cover,
    bookId
  ];
  db.query(q, [...values, bookId], (err, data) => {
    if(err) return res.json(err);
    return res.json("Book has been updated successfully.");
  })
})
// Show data of a single book

// show data that want to update
app.get("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const q = "SELECT * FROM books WHERE id = ?";
  db.query(q, [bookId], (err, data) => {
    if(err) return res.json(err);
    return res.json(data[0]);
  })
})
// connect to server
app.listen(8800, () => {
  console.log('Server is running on port 8800');
});