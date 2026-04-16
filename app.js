import express from "express";
import { 
  getEmployees, 
  getEmployee, 
  createEmployee, 
  updateEmployee, 
  deleteEmployee 
} from "#db/queries/employees";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});

app.get("/employees", async (req, res, next) => {
  try {
    const employees = await getEmployees();
    res.send(employees);
  } catch (err) {
    next(err);
  }
});

app.post("/employees", async (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send("Request body is required");
  }

  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required fields");
  }

  try {
    const newEmployee = await createEmployee({ name, birthday, salary });
    res.status(201).send(newEmployee);
  } catch (err) {
    next(err);
  }
});

app.get("/employees/:id", async (req, res, next) => {
  try {
    const employee = await getEmployee(req.params.id);
    if (!employee) {
      return res.status(404).send("Employee not found.");
    }
    res.send(employee);
  } catch (err) {
    next(err);
  }
});

app.delete("/employees/:id", async (req, res, next) => {
  try {
    const deletedEmployee = await deleteEmployee(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).send("Employee not found.");
    }
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

app.put("/employees/:id", async (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send("Request body is required");
  }

  const { name, birthday, salary } = req.body;
  const { id } = req.params;
  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required fields");
  }

  try {
    const updated = await updateEmployee({ id, name, birthday, salary });
    if (!updated) {
      return res.status(404).send("Employee not found.");
    }
    res.status(200).send(updated);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  res.status(500).send("Something went wrong.");
});

export default app;