import React, { useEffect, useState } from "react";
import { Table, Button, Container, Card } from "react-bootstrap";
import { getAllTasks, deleteTask } from "../API/taskApi";
import AddTask from "./AddTask";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container className="mt-4">
      {/* Add Task Form */}
      <Card className="p-3 mb-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h4 className="text-center mb-3">Add Task</h4>
        <AddTask onTaskAdded={loadData} />
      </Card>

      {error && (
        <div className="text-center text-danger mb-3">
          <p>{error}</p>
          <Button size="sm" onClick={loadData}>
            Try Again
          </Button>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Task List</h5>
        <span className="badge bg-secondary">{tasks.length} Tasks</span>
      </div>
      
      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Sr. No</th>
              <th>Task Title</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default TaskList;