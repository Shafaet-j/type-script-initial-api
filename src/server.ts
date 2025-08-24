import app from "./app";
import mongoose from "mongoose";
import config from "./app/config/index";

async function main() {
  try {
    
    

    // await mongoose.connect(`mongodb+srv://user-auth4:77ym77W5YAyxgyCu@cluster0.fluahev.mongodb.net/shaft?retryWrites=true&w=majority`);
    await mongoose.connect(`mongodb+srv://${config.dbUser}:${config.dbPass}@cluster0.fluahev.mongodb.net/${config.dbName}?retryWrites=true&w=majority`);

    app.listen(config.port, () => {
      console.log(`App runninggg on port ${config.port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

main();