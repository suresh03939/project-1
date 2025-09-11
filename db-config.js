// WARNING: Demo only. Do NOT store real credentials in client-side code.
const db = {
  host: "localhost",
  username: "admin",
  password: "password123",
};

function connectDB() {
  console.log("Connected to DB at " + db.host);
  return true; // allow callers to assert success
}

