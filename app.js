import express from "express"
import taskRouter from "./routes/task.routes.js"
const PORT = 5000
const app = express()
app.use(express.json())

app.use(taskRouter)
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})