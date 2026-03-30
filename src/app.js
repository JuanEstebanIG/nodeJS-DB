import express from "express"
import morgan from "morgan"
/*Routes*/
import taskRoutes from "./routes/task.routes.js"

const app = express();

// settings
app.set("port", 4000);

//Middlewares pequeñas funciones intermedias entre peticion y respuesta

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/tasks" , taskRoutes);


export default app