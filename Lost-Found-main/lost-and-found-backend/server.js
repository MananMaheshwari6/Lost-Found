// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { initialize } = require('./DB.js');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let connection;


(async () => {
  connection = await initialize();
})();


app.get('/items', async (req, res) => {
  try {
    const result = await connection.execute(`SELECT * FROM Item`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching items");
  }
});


app.post('/items', async (req, res) => {
  const { item_name, category, description, report_type, reporter_id } = req.body;
  try {
    const result = await connection.execute(
      `INSERT INTO Item (item_name, category, description, report_type, report_date, status, reporter_id)
       VALUES (:item_name, :category, :description, :report_type, SYSDATE, 'open', :reporter_id)`,
      { item_name, category, description, report_type, reporter_id },
      { autoCommit: true }
    );
    res.json({ message: "Item reported successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error reporting item");
  }
});


app.post('/claim', async (req, res) => {
  const { item_id, student_id } = req.body;
  try {
    await connection.execute(
      `INSERT INTO Claim (item_id, student_id, claim_date, claim_status)
       VALUES (:item_id, :student_id, SYSDATE, 'pending')`,
      { item_id, student_id },
      { autoCommit: true }
    );
    res.json({ message: "Claim submitted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error submitting claim");
  }
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
