import React from "react";
import "./App.css";
import { Container, Row, Col, Button } from "react-bootstrap";

function App(): React.JSX.Element {
    return (
        <div
            className="App"
            style={{ border: "1px solid blue", padding: "4px" }}
        >
            <h1>This is heading text</h1>
            <img src="/images.jpg" alt="A picture of a cat squinting" />
            <header className="App-header">
                UM COS420 with React Hooks and TypeScript
            </header>
            <p>
                Edit <code>src/App.tsx</code> and save. This page will
                automatically reload. Turner Simis Hello World
            </p>
            <p>
                This is just a paragraph of text. It can go onto multiple lines,
                if you want.
            </p>

            <h2>Unordered List:</h2>
            <ul>
                <li>First thing</li>
                <li>Another thing</li>
                <li>A third item</li>
                <li>A fourth item</li>
            </ul>

            <ol>
                <li>First thing</li>
                <li>Another thing</li>
                <li>A third item</li>
            </ol>
            <Button
                className="btn btn-primary"
                onClick={() => {
                    console.log("Hello World!");
                }}
            >
                Log Hello World
            </Button>
            <Container>
                <Row>
                    <Col>
                        <div
                            style={{
                                width: "50px",
                                height: "100px",
                                backgroundColor: "red",
                            }}
                        ></div>
                    </Col>
                    <Col>
                        <div
                            style={{
                                width: "50px",
                                height: "100px",
                                backgroundColor: "red",
                            }}
                        ></div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default App;
