import mongoose from "mongoose";

export const conectMongoDb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/tu_db_local");
    console.log("Conectado a MongoDB local");
  } catch (error) {
    console.error("Error al conectar MongoDB local", error);
  }
};

