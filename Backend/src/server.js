import express from "express";

const app = express();

const port = 5000;

app.get("/", (req, res) => {
  console.log(`Hello from backend ${port}`);
});

app.listen(port, () => console.log(`server started on port ${port}`));
