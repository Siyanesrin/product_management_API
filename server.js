const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')

dotenv.config()

const app = express()

connectDB()

app.use(express.json())
app.use('/api/products', productRoutes)

app.get('/', (req, res) => {
    res.send("Product API is Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})