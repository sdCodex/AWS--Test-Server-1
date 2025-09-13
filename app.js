import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(`Hello from port ${3000}`);
});

app.use((req, res) => {
  res.send(`Not found on port ${port}`);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
