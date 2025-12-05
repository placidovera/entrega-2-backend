import mongoose from "mongoose";

export const conectMongoDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://pmartinvera_db_user:pelado1983@cluster0.usuraz5.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("Conectado a MongoDB Atlas");
  } catch (error) {
    console.error("Error al conectar a MongoDB Atlas:", error);
  }
};
