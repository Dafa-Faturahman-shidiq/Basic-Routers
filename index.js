const express = require("express");
const app = express();
const PORT = 3000;
const bodyParser = require("body-parser");
const db = require("./connection");
const respond = require("./respond")

// routers / URL / Endpoint utama

app.use(bodyParser.json())

app.get('/', (req, res) => {
    const sql = "SELECT * FROM kelas"

    db.query(sql, (error, result) => {
        // hasil data dari mysql
        respond(200, result, "get all data murid", res)
    })

})

app.get('/find', (req, res) => {
    const sql = `SELECT nama_lengkap FROM kelas WHERE nis = ${req.query.nis}`
    db.query(sql, (error, result) => {
        respond(200, result, "find murid name", res)
    })
    console.log("find nis: ", req.query.nis )
})

app.put('/username', (req, res) => {
    console.log({requestFromOutside: req.body})
    res.send("update berhasil")
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})