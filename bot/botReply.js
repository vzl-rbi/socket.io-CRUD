export const getBotReply = (message) => {
  const msg = message.toLowerCase();

  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Greetings
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey"))
    return random([
      "👋 Hellooo there! Ready to bookify your day?",
      "📚 Well hello, bookworm! What's the story?",
      "👋 Hiya! Did someone say 'books'?",
    ]);

  // Book-related
  if (msg.includes("book"))
    return random([
      "📚 Books? My favorite topic! Whatcha looking for?",
      "📖 Shh... I was reading! Just kidding 😄",
      "📚 Warning: Books may cause extreme knowledge!",
    ]);

  // Price
  if (
    msg.includes("price") ||
    msg.includes("cost") ||
    msg.includes("expensive")
  )
    return random([
      "💰 Cheaper than your daily coffee ☕",
      "💰 Knowledge on a budget!",
      "💰 Even Scrooge McDuck approves!",
    ]);

  // Jokes
  if (msg.includes("joke") || msg.includes("funny"))
    return random([
      "🤣 Why don’t books get lost? They know their place!",
      "📚 What’s a ghost’s favorite book? A boo-k!",
      "😂 Why was the math book sad? Too many problems!",
    ]);

  // Goodbye
  if (msg.includes("bye"))
    return random([
      "👋 Bye! Don't let the book bugs bite!",
      "📚 Farewell! May your TBR pile grow!",
      "👋 See ya! One more chapter, okay?",
    ]);

  // Default
  return random([
    "🤖 Try asking about books, prices, or tell me a joke!",
    "📚 I'm listening... bookishly!",
    "😎 I'm here for book puns. They're novel!",
    "📖 Fun fact: Reading this counts as reading!",
  ]);
};
