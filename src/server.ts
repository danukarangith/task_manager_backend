import app from "./app";
import { sequelize } from "./db";
import { Task } from "./models/Task";

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.sync();
    console.log("Database synced!");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error("Error:", error);
  }
})();
