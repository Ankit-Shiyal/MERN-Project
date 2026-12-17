import React from "react";
import { Navbar, Container } from "react-bootstrap";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Task Manager</Navbar.Brand>
        </Container>
      </Navbar>

      <TaskList />
    </>
  );
};

export default App;