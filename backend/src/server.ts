import "dotenv/config";
import app from "./app.js";
import { db } from "./config/firebase.js";

const PORT = process.env.PORT || 5000;

db.collection("test")
  .get()
  .then(() => console.log("Firebase connection successful!"))
  .catch((error) => console.error("Firebase connection error:", error));

app.listen(PORT, () => {
  console.log("server basladi", PORT);
});