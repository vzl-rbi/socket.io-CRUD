import express from "express";
import dotenv from "dotenv";
import { Server } from "socket.io";
import { connectToDb } from "./database/index.js";
import { Book } from "./model/bookModel.js";
import { Chat } from "./model/chatModel.js";
import { getBotReply } from "./bot/botReply.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect DB
await connectToDb();

const server = app.listen(PORT, () => {
  console.log(`🚀 Server started at http://localhost:${PORT}`);
});

const io = new Server(server, {
  cors: { origin: "*" },
});
/*
// 🤖 Bot logic or response
const getBotReply = (message) => {
  const msg = message.toLowerCase();

  if (msg.includes("hello")) return "👋 Hello! How can I help you?";
  if (msg.includes("book")) return "📚 You can add, update or delete books!";
  if (msg.includes("price")) return "💰 Book prices are shown in real-time!";
  if (msg.includes("bye")) return "👋 Goodbye! See you soon.";

  return "🤖 I am a bot. Please ask about books!";
};
*/

// 🔁 Broadcast full book list
const broadcastBooks = async () => {
  const books = await Book.find();
  io.emit("booksUpdated", books);
};

io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  // 📖 Books
  socket.on("getBook", async () => {
    const books = await Book.find();
    socket.emit("booksUpdated", books);
  });

  socket.on("addBook", async ({ bookName, bookPrice }) => {
    await Book.create({ bookName, bookPrice });
    await broadcastBooks();
  });

  socket.on("updateBook", async ({ bookId, bookName, bookPrice }) => {
    await Book.findByIdAndUpdate(bookId, { bookName, bookPrice });
    await broadcastBooks();
  });

  socket.on("deleteBook", async ({ bookId }) => {
    await Book.findByIdAndDelete(bookId);
    await broadcastBooks();
  });

  // 💬 Load chat history
  socket.on("loadMessages", async () => {
    const messages = await Chat.find().sort({ createdAt: 1 });
    socket.emit("chatHistory", messages);
  });

  // 💬 Chat message (SINGLE SOURCE OF TRUTH)
  socket.on("sendMessage", async (message) => {
    if (!message) return;

    // Save user message
    const userMessage = await Chat.create({
      message,
      sender: socket.id,
    });

    io.emit("receiveMessage", userMessage);

    // 🤖 Bot reply
    setTimeout(async () => {
      const botReply = getBotReply(message);

      const botMessage = await Chat.create({
        message: botReply,
        sender: "BOT",
      });

      io.emit("receiveMessage", botMessage);
    }, 1000);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

// first version of code which i learned socket.io
/*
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
*/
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
