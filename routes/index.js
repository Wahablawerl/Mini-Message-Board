const express = require("express");
const router = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

router.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

router.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});

router.post("/new", (req, res) => {
  const messageText = req.body.messageText;
  const messageUser = req.body.messageUser;

  // Push the new message object into the messages array
  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date(),
  });

  res.redirect("/");
});

router.get("/message/:id", (req, res) => {
  const messageIndex = parseInt(req.params.id);

  if (messageIndex >= 0 && messageIndex < messages.length) {
    const message = messages[messageIndex];
    res.render("detail", {
      title: "Message Details",
      message: message,
    });
  } else {
    // Simple 404 handling
    res.status(404).send("Message Not Found");
  }
});

module.exports = router;
