const express = require("express");
const fs = require("node:fs");
const app = express();
const port = 3000;

function readData() {
  const users = fs.readFileSync("data.json", "utf-8");
  return JSON.parse(users);
}

function writeData(users) {
  fs.writeFileSync("data.json", JSON.stringify(users), "utf-8");
}

// const parseData = (req, res, next) => {
//   let data = "";
//   req.on("data", (chuck) => {
//     data += chuck;
//   });

//   req.on("end", () => {
//     const info = JSON.parse(data);
//     req.body = info;
//     next();
//   });
// };

app.use(express.json());

app.get("/", (req, res, next) => {
  const users = readData();
  res.status(200).json({ message: "fetch successfully", data: users });
});

// app.get("/user", (req, res, next) => {
//   console.log({ req });
//   const users = readData();
//   res.status(200).json({ message: "fetch successfully", data: users });
// });

app.get("/user", (req, res, next) => {
  console.log({ params: req.params, body: req.body, query: req.query });
  // const id = req.params.id;
  const name = req.query.search;
  const id = req.query.id;
  const users = readData();
  if (id && name) {
    const user = users.find(
      (user) => user.id === Number(id) && user.name === name
    );
    return res.status(200).json({ message: "fetch successfully", data: user });
  } else if (name) {
    const user = users.find((user) => user.name === name);
    return res.status(200).json({ message: "fetch successfully", data: user });
  } else if (id) {
    const user = users.find((user) => user.id === Number(id));
    return res.status(200).json({ message: "fetch successfully", data: user });
  }
  res.status(200).json({ message: "fetch successfully", data: users });
});

app.post("/", (req, res, next) => {
  const body = req.body;
  const users = readData();
  const exist = users.find((user) => user.email === body.email);
  if (exist) {
    return res.status(409).json({ message: "user exist" });
  }
  body.id = Date.now();
  users.push(body);
  writeData(users);
  return res.status(201).json({ message: "user added successfully" });
});

app.all("{*dummy}", (req, res, next) => {
  res.status(404).json("invalid url");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
