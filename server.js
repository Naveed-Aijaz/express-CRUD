import express from "express"
 import { postRouter } from "./Routes/index.js";

const app = express()
const PORT = 5002;
app.use(express.json())

app.get("/", (req, res) =>{
 res.send("hello")
})


app.use("/api/v1",  postRouter)

app.listen(PORT, () => console.log(`server running on localhost:${PORT}`))

