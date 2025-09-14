import React from 'react';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

function App() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow">
            <Card.Body className="text-center p-5">
              <h1 className="mb-4">Task</h1>
              <div className="d-flex justify-content-between align-items-center">
                <Button variant="success" className="px-4">Add Task</Button>
                <input 
                  type="text" 
                  className="form-control w-75" 
                  placeholder="Enter task..."
                />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
