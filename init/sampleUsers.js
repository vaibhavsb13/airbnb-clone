const { faker } = require("@faker-js/faker");

function createRandomUser() {
  return {
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
}

const users = [];

for (let i = 0; i < 20; i++) {
  users.push(createRandomUser());
}

module.exports = users;
