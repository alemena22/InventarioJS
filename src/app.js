import express, { Router } from "express"
import cors from "cors"
import inventarioRouter from "./service/InventarioService.js"

const app = express()
app.use(cors())
app.use(express.json())
app.use("/inventario", inventarioRouter)

export default app