const User = require('../models/user');

async function insertNewUser(name, email, phone) {
    const user = new User({
      name: name,
      email: email,
      phone: phone,
    });


    await user.save();
}

module.exports = { insertNewUser };