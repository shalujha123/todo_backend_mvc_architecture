import Todo from "../model/Todo.js";

// create todo
export const createTodo = async (req, res) => {
  const { task, status } = req.body;
  if (task.trim() === "") {
    return res.status(400).json({ message: "Input field should not be empty" });
  }

  try {
    const newTask = new Todo({ task, status });
    await newTask.save();
    res.status(200).json({ message: "Task created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to create task" });
  }
};

// get todos
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
};

// delete todo
export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  try {
    const delTodo = await Todo.findByIdAndDelete(id);
    if (!delTodo) {
      res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete todo" });
  }
};

// update task
export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { task, status } = req.body;
  try {
    const updateTodo = await Todo.findByIdAndUpdate(
      id,
      { task, status },
      { new: true }
    );
    if (!updateTodo) {
      res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ 
        message: "Task updated successfully",
        data: updateTodo
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task" });
  }
};
