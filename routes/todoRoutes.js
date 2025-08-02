import express from "express"
import {createTodo, getTodos,deleteTodo,updateTodo} from "../controller/todoController.js"


const router = express.Router()

router.post("/todo",createTodo)
router.get("/todos",getTodos)
router.delete("/todo/:id",deleteTodo)
router.put("/todo/:id",updateTodo)


export default router;