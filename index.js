// 1️⃣ Express’i yükle
const express = require("express");

// 2️⃣ App oluştur
const app = express();

// 3️⃣ JSON body parser
app.use(express.json());

// 4️⃣ Fake DB
const users = [
  { id: 1, name: "Ali", age: 25 },
  { id: 2, name: "Ayşe", age: 30 },
];

// 5️⃣ GET tüm kullanıcılar
app.get("/users", (req, res) => {
  res.json(users);
});

// 6️⃣ GET tek kullanıcı
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).send("Kullanıcı bulunamadı");
  }
});

// 7️⃣ POST kullanıcı ekle
app.post("/users", (req, res) => {
  const { name, age } = req.body;
  const id = users.length + 1;
  const newUser = { id, name, age };
  users.push(newUser);
  res.json(newUser);
});

// 8️⃣ PUT kullanıcı güncelle
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age } = req.body;
  const user = users.find((u) => u.id === id);
  if (user) {
    user.name = name || user.name;
    user.age = age || user.age;
    res.json(user);
  } else {
    res.status(404).send("Kullanıcı bulunamadı");
  }
});

// 9️⃣ DELETE kullanıcı sil
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    const deletedUser = users.splice(index, 1);
    res.json(deletedUser[0]);
  } else {
    res.status(404).send("Kullanıcı bulunamadı");
  }
});

// 10️⃣ Server başlat
app.listen(3000, () => {
  console.log("Express server 3000 portunda çalışıyor");
});
