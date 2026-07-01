import mongoose from "mongoose"

export const ConnectDB =  async () => {
    await mongoose.connect(`mongodb+srv://manindersolitaire:mynameismaninder@cluster0.kkpgvue.mongodb.net/todo-app1`)
    console.log('DB Connected!!')
}