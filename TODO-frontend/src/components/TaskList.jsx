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
    <Container className="py-5" style={{ maxWidth: "850px" }}>
      <Card className="shadow-sm border-0 rounded-3 mb-4">
        <Card.Body className="p-4">
          <h4 className="text-center fw-semibold mb-1">Add Task</h4>
          <p className="text-center text-muted small mb-3">
            Keep track of your daily tasks easily
          </p>
          <div className="mx-auto" style={{ maxWidth: "600px" }}>
            <AddTask onTaskAdded={loadData} />
          </div>
        </Card.Body>
      </Card>

      {error && (
        <div className="text-center text-danger mb-3">
          <p className="mb-2">{error}</p>
          <Button size="sm" onClick={loadData}>
            Try Again
          </Button>
        </div>
      )}

      <Card className="shadow-sm border-0 rounded-3">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 fw-semibold">Task List</h5>
            <span className="badge bg-dark rounded-pill px-3 py-2">
              {tasks.length} Tasks
            </span>
          </div>

          {loading ? (
            <p className="text-center text-muted my-4">Loading...</p>
          ) : tasks.length === 0 ? (
            <p className="text-center text-muted my-4">
              No tasks found. Add a new task above!
            </p>
          ) : (
            <Table hover responsive className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "80px" }} className="text-center">
                    Sr. No
                  </th>
                  <th>Task Title</th>
                  <th style={{ width: "220px" }}>Created At</th>
                  <th style={{ width: "110px" }} className="text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((item, index) => (
                  <tr key={item._id}>
                    <td className="text-center text-muted">{index + 1}</td>
                    <td className="fw-medium">{item.title}</td>
                    <td className="text-muted small">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="text-center">
                      <Button
                        variant="outline-danger"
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
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TaskList;