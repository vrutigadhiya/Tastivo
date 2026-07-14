import mongoose from 'mongoose'

export const connectDB = async () => {
  await mongoose.connect('mongodb://food:food01@ac-1pwn3xn-shard-00-00.x3j8mpy.mongodb.net:27017,ac-1pwn3xn-shard-00-01.x3j8mpy.mongodb.net:27017,ac-1pwn3xn-shard-00-02.x3j8mpy.mongodb.net:27017/?ssl=true&replicaSet=atlas-86eert-shard-0&authSource=admin&appName=Cluster0')
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log("Error" , err);
  })
}