import express from "express"
import cors from "cors"
import multer from "multer"
import mysql2 from "mysql2"
import path from "path"




const db = mysql2.createConnection({
    host: "localhost",
    port: 3306,
    user: "root",
    database: "product_upload"
})


const cout = console.log

const app = express()
const port = process.env.PORT || 3000


const storage = multer.diskStorage({
    filename: (req, file, cb) => {
        const today = new Date().toISOString().replace(/[:.]/g, '-'); // full timestamp
        const fileName = `AB_Seed_${today}${path.extname(file.originalname)}`;
        cb(null, fileName)
    },
    destination: (req, file, cb) => {
        cb(null, "./upload")
    }
})


app.use("/files", express.static("./upload"))

const upload = multer({
    storage: storage
})

app.use(cors())


app.get('/', (req, res) => {
    res.send("hi express server")
})


app.post('/api/products', upload.single("file"), (req, res) => {
    const { description, tabe } = req.body
    cout("body: ", req.body)
    const imgname = req.file.filename


    const sql = `insert into products (description, imgname, tabename)
    value(?, ?, ?)`

    db.execute(sql, [description, imgname, tabe], (err, result) => {
        if (err) {
            cout("Error: ", err)
            res.json({
                mgs: "internal server error"
            })
        } else {
            cout("result: ", result)
            res.json({
                ok: true,
                mgs: "successfuly submit"
            })
        }
    })
})



app.get("/api/products", (req, res) => {

    const sql = `select * from products`
    db.execute(sql, (err, products) => {
        if (err) {
            cout("Error: ", err)
            res.json({
                mgs: "internal server error",
                ok: false
            })
        } else {
            cout("products: ", products)
            res.json({
                mgs: "recive data from database",
                ok: true,
                data: products
            })
        }
    })
})

app.listen(port, (err) => {
    if (err) {
        cout("Error: ", err)
    } else {
        cout(`app start on localhost:${port}`)
    }
})