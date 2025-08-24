import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
  port: process.env.PORT || 5002,
  dbUser: process.env.DB_USER,
  dbName: process.env.DB_NAME,
  dbPass: process.env.DB_PASS
  
};