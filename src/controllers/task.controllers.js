import { taskModel } from "../models/task.model.js";

const getTasks = async (req, res) => {
    try {
        const result = await taskModel.getAllTasks();

        res.json({
            message: "getTasks",
            data: result
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al obtener las tareas",
            error: error
        })
    }
}

const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await taskModel.getTaskById(id);

        res.json({
            message: "getTaskById",
            data: result
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al obtener la tarea",
            error: error
        })
    }
}

const deleteTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await taskModel.deleteTask(id);

        res.json({
            message: "deleteTask",
            data: result
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al eliminar la tarea",
            error: error
        })
    }
}

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const result = await taskModel.updateTask(id, name, description);

        res.json({
            message: "updateTask",
            data: result
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al actualizar la tarea",
            error: error
        })
    }
}

const setTask = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (name === undefined || description === undefined || name.trim() === "" || description.trim() === "") {
            return res.status(400).json({
                message: "Bad Request",
                error: "Los campos name y description son obligatorios"
            })
        }

        const result = await taskModel.createTask(name, description);

        res.json({
            message: "setTask",
            data: result
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error al crear la tarea",
            error: error
        })
    }
}

export const methods = {
    getTasks,
    setTask,
    getTaskById,
    deleteTaskById,
    updateTask
}
