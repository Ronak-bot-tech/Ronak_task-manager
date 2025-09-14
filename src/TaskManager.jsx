import React, { useState } from 'react';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

const TaskManager = () => {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (taskInput.trim() !== '') {
      setTasks([...tasks, taskInput]);
      setTaskInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <Container className="task-container">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="task-card">
            <Card.Body className="p-5">
              <h1 className="text-center mb-4">Task Manager</h1>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <input 
                  type="text" 
                  className="form-control task-input" 
                  placeholder="What needs to be done?"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <Button 
                  variant="success" 
                  className="ms-3 add-button"
                  onClick={handleAddTask}
                >
                  Add Task
                </Button>
              </div>
              
              {tasks.length > 0 && (
                <div className="task-list">
                  {tasks.map((task, index) => (
                    <div key={index} className="task-item p-2 mb-2 bg-light rounded">
                      {task}
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TaskManager;
