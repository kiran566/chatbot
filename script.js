const inputForm = document.getElementById('input-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const chatHist = document.getElementById('chat-hist');
const newChatBtn = document.getElementById('new-chat-btn');

const chats = [];
let currentChatId = null;

function createMessageElement(text, className) {
  const div = document.createElement('div');
  div.classList.add('message', className);
  div.textContent = text;
  return div;
}

function addMessage(text, sender) {
  const className = sender === 'user' ? 'message-user' : 'message-bot';
  const messageElem = createMessageElement(text, className);
  chatBox.appendChild(messageElem);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function renderChatMessages(messages) {
  chatBox.innerHTML = '';
  messages.forEach(({ sender, text }) => {
    addMessage(text, sender);
  });
}

function addChatHistoryItem(title, chatId) {
  const li = document.createElement('li');
  li.textContent = title;
  li.dataset.chatId = chatId;

  li.addEventListener('click', () => {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;
    currentChatId = chatId;
    renderChatMessages(chat.messages);
    Array.from(chatHist.children).forEach(child => child.classList.remove('active'));
    li.classList.add('active');
  });

  chatHist.appendChild(li);
}

newChatBtn.addEventListener('click', () => {
  chatBox.innerHTML = '';
  const newChat = {
    id: Date.now().toString(),
    title: `Chat ${chats.length + 1}`,
    messages: []
  };
  chats.push(newChat);
  currentChatId = newChat.id;
  addChatHistoryItem(newChat.title, newChat.id);

  Array.from(chatHist.children).forEach(child => child.classList.remove('active'));
  chatHist.lastChild.classList.add('active');
});

inputForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const text = userInput.value.trim();
  if (!text) return;

  if (!currentChatId) newChatBtn.click();

  const currentChat = chats.find(c => c.id === currentChatId);
  if (!currentChat) return;

  // user message
  currentChat.messages.push({ sender: 'user', text });
  addMessage(text, 'user');
  userInput.value = '';

  // show loading
  addMessage("Typing...", "bot");

  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();

    // remove "Typing..."
    chatBox.lastChild.remove();

    const botReply = data?.reply || "No response from AI";

    currentChat.messages.push({ sender: 'bot', text: botReply });
    addMessage(botReply, 'bot');

  } catch (error) {
    chatBox.lastChild.remove();
    addMessage("Error connecting to backend ❌", 'bot');
    console.error(error);
  }
});