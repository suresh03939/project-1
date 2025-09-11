// WARNING: Demo only. Do NOT store real credentials in client-side code.
const db = {
  host: "localhost",
  username: "admin",
  password: "password123",
};

/**
 * Connect to the demo DB.
 * @returns {boolean} true if the (mock) connection succeeded
 */
function connectDB() {
  console.log("Connected to DB at " + db.host);
  return true;
}

