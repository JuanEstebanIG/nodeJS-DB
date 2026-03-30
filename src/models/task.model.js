import getConnection from "../database/database.js";

const getAllTasks = async () => {
    const conection = await getConnection();
    const result = await conection.query("SELECT * FROM tasks");
    return result;
};

const getTaskById = async (id) => {
    const conection = await getConnection();
    const result = await conection.query("SELECT * FROM tasks WHERE id = ?", [id]);
    return result;
};

const createTask = async (name, description) => {
    const conection = await getConnection();
    const result = await conection.query(`INSERT INTO tasks (name, description) VALUES (?, ?)`, [name, description]);
    return result;
};

const updateTask = async (id, name, description) => {
    const conection = await getConnection();
    const result = await conection.query("UPDATE tasks SET name = ?, description = ? WHERE id = ?", [name, description, id]);
    return result;
};

const deleteTask = async (id) => {
    const conection = await getConnection();
    const result = await conection.query("DELETE FROM tasks WHERE id = ?", [id]);
    return result;
};

export const taskModel = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
