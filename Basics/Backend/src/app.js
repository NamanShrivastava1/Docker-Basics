import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from the backend!" });
});

app.get("/api/data", (req, res) => {
  const data = {
    id: 1,
    name: "Sample Data",
    description: "This is some sample data from the backend.",
  };
  res.status(200).json(data);
});

app.get("/api/items", (req, res) => {
  const items = [
    { id: 1, name: "Item 1", price: 10.99 },
    { id: 2, name: "Item 2", price: 19.99 },
    { id: 3, name: "Item 3", price: 5.49 },
    { id: 4, name: "Item 4", price: 15.0 },
  ];
  res.status(200).json(items);
});

export default app;
