// services/users.service.js

let users = [
  { id: 1, name: "Ali", age: 25 },
  { id: 2, name: "Ayşe", age: 30 },
];

// TÜM KULLANICILARI GETİR
const getAllUsers = () => {
  return users;
};

// ID İLE KULLANICI BUL
const getUserById = (id) => {
  return users.find((user) => user.id === id);
};

// YENİ KULLANICI OLUŞTUR
const createUser = (name, age) => {
  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);
  return newUser;
};

// KULLANICI GÜNCELLE
const updateUser = (id, name, age) => {
  const user = users.find((u) => u.id === id);
  if (!user) return null;

  user.name = name;
  user.age = age;
  return user;
};

// KULLANICI SİL
const deleteUser = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  return users.splice(index, 1)[0];
};

// EXPORT
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
