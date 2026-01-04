const userService = require("../services/users.service");

const getUsers = (req, res) => {
  res.json(userService.getAllUsers());
};

const getUser = (req, res) => {
  const id = Number(req.params.id);
  const user = userService.getUserById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

const createUser = (req, res) => {
  const { name, age } = req.body;

  const user = userService.createUser(name, age);
  res.status(201).json(user);
};

const updateUser = (req, res) => {
  const id = Number(req.params.id);
  const { name, age } = req.budy;

  const user = userService.updateUser(id, name, age);
  if (!user) {
    return res.status(404).json({ message: "kullanıcı bulunamadı" });
  }
  res.json(user);
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);

  const user = userService.deleteUser(id);
  if (!user) {
    return res.status(404).json({ message: "kullanıcı bulunmadı" });
  }
  res.json(user);
};
module.exports = {
  getUser,
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
