import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
import { Server } from "socket.io";
import { connectToDb } from "./database/index.js";
import { Book } from "./model/bookModel.js";
const PORT = process.env.PORT || 3000;
//connected to database
await connectToDb();

const server = app.listen(PORT, () =>
  console.log(`Server has started at http://localhost:${PORT}`)
);

const io = new Server(server);
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  //addBook creat

  socket.on("addBook", async (data) => {
    console.log(data);
    try {
      if (data) {
        const { bookName, bookPrice } = data;
        const newBook = await Book.create({
          bookName: bookName,
          bookPrice: bookPrice,
        });
        socket.emit("response", {
          status: 200,
          message: "Book created Successfully!!",
          data: newBook,
        });
      }
    } catch (error) {
      socket.emit("response", {
        status: 500,
        error: "Something went wrong!!",
      });
    }
  });

  //getBook
  socket.on("getBook", async (data) => {
    try {
      if (data) {
        const fetchedBook = await Book.find();
        socket.emit("response", {
          message: "Book Fetched successfully!!",
          data: fetchedBook,
        });
        console.log("All book", fetchedBook);
      }
    } catch (error) {
      socket.emit("response", {
        status: 500,
        error: "Something went wrong!!",
      });
    }
  });

  //Update Book
  socket.on("updateBook", async (data) => {
    try {
      if (data) {
        const { bookName, bookPrice, bookId } = data;
        const updatedBook = await Book.findByIdAndUpdate(
          bookId,
          {
            bookPrice,
            bookName,
          },
          {
            new: true, //this help to provide new updated data asap
          }
        );
        socket.emit("response", {
          message: "Book Updated successfully!!",
          data: updatedBook,
        });
        console.log("Updated Book", updatedBook);
      }
    } catch (error) {
      socket.emit("response", {
        status: 500,
        error: "Something went wrong!!",
      });
    }
  });

  //Delete Book
  socket.on("deleteBook", async (data) => {
    try {
      if (data) {
        const { bookId } = data;
        const deletedbook = await Book.findByIdAndDelete(bookId);
        socket.emit("response", {
          message: "Book Deleted Succesfully!!",
          data: deletedbook,
        });
      }
    } catch (error) {
      socket.emit("response", {
        status: 500,
        error: "Something went wrong!!",
      });
    }
  });
});

/*
const io = new Server(server);
io.on("connection", (socket) => {
  // console.log(socket.id);
  // socket.emit("greet", {
  //   greeting: "Hello sir,  welcome to the Socket.Io",
  // });
  console.log("Client connected:", socket.id);
  socket.on("sendData", (data) => {
    // console.log(data);
    if (data) {
      // socket.emit("response", "Thank you!!. I received your Data");
      // Server sends to ALL connected clients
      io.emit("globalMessage", { message: "Hello, Everyone!!" });
    }
  });
  // socket.on("disconnect", () => {
  //   console.log("User is Disconnected!!");
  // });
});

*/
