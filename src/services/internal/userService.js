const users = [];

const userService = {
  getAllUsers: () => {
    return users;
  },

  getUserById: (id) => {
    return users.find(user => user.id === id);
  },

  createUser: (userData) => {
    const newUser = {
      id: Date.now().toString(),
      ...userData
    };
    users.push(newUser);
    return newUser;
  },

  updateUser: (id, updateData) => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    users[userIndex] = { ...users[userIndex], ...updateData };
    return users[userIndex];
  },

  deleteUser: (id) => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;
    users.splice(userIndex, 1);
    return true;
  }
};

module.exports = userService;