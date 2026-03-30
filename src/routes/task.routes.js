import { Router } from "express"
import { methods as taskControllers } from "../controllers/task.controllers.js"

const router = Router();

router.get("/", taskControllers.getTasks);
router.post("/", taskControllers.setTask);
router.get("/:id", taskControllers.getTaskById);
router.delete("/:id", taskControllers.deleteTaskById);
router.put("/:id", taskControllers.updateTask);

export default router;
