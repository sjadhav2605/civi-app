const db = require('./models');

async function checkUsers() {
  try {
    const users = await db.User.findAll();
    console.log("Users in DB:", users.map(u => ({ id: u.id, email: u.email, status: u.status })));
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

checkUsers();
