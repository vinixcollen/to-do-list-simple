import "dotenv/config"
import express from "express"
import { prisma } from "./db"
import {z} from "zod"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import cors from "cors"

const app = express();

app.use(express.json())

const frontend_url = ["http://localhost:3000"]
if (process.env.FRONTEND_URL) {
    frontend_url.push(process.env.FRONTEND_URL)
}
app.use(cors({
    origin: frontend_url
}))

const createTodoSchema = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().optional()
})

const updateTodoSchema = z.object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().nullable().optional(),
    isDone: z.boolean().optional()
})

app.get("/", (req, res) => {
    res.send("Hello!");
});

app.get("/todos", async (req, res) => {
    const todos = await prisma.todo.findMany({
        orderBy: {
            createdAt: "asc"
        }
    })
    res.json({todos})
})

app.get("/todos/:id", async (req, res) => {
    const id = req.params.id
    const todo = await prisma.todo.findUnique({
        where: {id: id}
    })
    if (todo == null) {
        return res.status(404).json({ message: "Todo not found" })
    }
    res.json({todo})
})


app.post("/todos", async (req, res) => {
    const validationResult = createTodoSchema.safeParse(req.body)
    if ( !validationResult.success ) {
        return res.status(400).json({ error: validationResult.error.issues })
    }
    try{
        const todo = await prisma.todo.create({
            data: {
                title: validationResult.data.title,
                description: validationResult.data.description
            }
        })
        res.status(201).json({ todo })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
})

app.patch("/todos/:id", async (req, res) => {
    const id = req.params.id
    const validationResult = updateTodoSchema.safeParse(req.body)
    if ( !validationResult.success ) {
        return res.status(400).json({ error: validationResult.error.issues })
    }
    try{
        const todo = await prisma.todo.update({
            where: {id: id},
            data: {
                isDone: validationResult.data.isDone,
                title: validationResult.data.title,
                description: validationResult.data.description
            }
        })
        res.status(200).json(todo)
    } catch (error) {
        if ( error instanceof PrismaClientKnownRequestError && error.code === "P2025" ) {
            return res.status(404).json({ message: "Todo Not Found" })
        }
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
})

app.delete("/todos/:id", async (req, res) => {
    const id = req.params.id
    try {
        await prisma.todo.delete({
            where: {
                id: id
            }
        })
        res.status(204).end()
    } catch (error) {
        if (error instanceof PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ message: "Todo Not Found" })
        }
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
})

const PORT = Number(process.env.PORT) || 3001
app.listen(PORT, () => {
    console.log(`Listening at port http://localhost:${PORT}/`)
})