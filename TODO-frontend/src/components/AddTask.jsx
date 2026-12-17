import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { addTask } from "../API/taskApi";

function AddTask({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      setLoading(true);
      await addTask({ title: title.trim() });
      setTitle("");
      if (onTaskAdded) {
        await onTaskAdded();
      }
    } catch (err) {
      console.error("Submit Error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form noValidate onSubmit={handleSubmit}>
      <InputGroup hasValidation>
        <Form.Control
          type="text"
          name="title"
          placeholder="Enter a new task..."
          className="py-2"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          isInvalid={!!error}
        />
        <Button type="submit" variant="primary" className="px-4" disabled={loading}>
          {loading ? "Adding..." : "Add Task"}
        </Button>
        <Form.Control.Feedback type="invalid">
          {error}
        </Form.Control.Feedback>
      </InputGroup>
    </Form>
  );
}

export default AddTask;