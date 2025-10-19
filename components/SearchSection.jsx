import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SearchSection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Restore messages if coming back from landing page or from localStorage
  const initialMessages =
    location.state?.restoredMessages ||
    JSON.parse(localStorage.getItem("savedMessages")) ||
    [];

  const [messages, setMessages] = useState(initialMessages);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    localStorage.setItem("savedMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(),
      isIdea: inputMessage.toLowerCase().includes("idea"),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API_KEY_MISSING");

      const modelName = "gemini-2.5-flash";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: userMessage.text }] }] }),
        }
      );

      const data = await response.json();
      const aiResponse =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response generated.";

      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString(),
        isIdeaReply: userMessage.isIdea,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const aiMessage = {
        id: Date.now() + 1,
        text:
          error.message === "API_KEY_MISSING"
            ? "⚠️ API Key Missing. Add your Gemini key in .env.local"
            : `❌ ${error.message}`,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString(),
        isError: true,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const goToLandingPage = (idea) => {
    navigate("/landing", { state: { idea, messages } });
  };

  // Clear all messages
  const clearChats = () => {
    setMessages([]);
    localStorage.removeItem("savedMessages");
  };

  // Delete single chat
  const deleteChat = (id) => {
    const updated = messages.filter((msg) => msg.id !== id);
    setMessages(updated);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen font-[Poppins] bg-gray-50 gap-4 p-2">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 bg-indigo-500 text-white p-4 rounded-lg shadow-md flex flex-col">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold">💡 IdeaChat</h1>
          <button
            onClick={clearChats}
            className="text-sm px-3 py-1 bg-red-500 rounded-lg hover:bg-red-600 font-semibold transition"
          >
            Clear All
          </button>
        </div>
        <p className="text-indigo-200 text-sm">AI chat & idea generator</p>
        <div className="flex-1 mt-4 overflow-y-auto space-y-3">
          {messages
            .filter((msg) => msg.sender === "user")
            .map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col bg-indigo-300 p-2 rounded shadow relative"
              >
                <p className="break-words">{msg.text}</p>
                <p className="text-xs text-indigo-100 mt-1">{msg.timestamp}</p>

                {/* Single delete button */}
                <button
                  onClick={() => deleteChat(msg.id)}
                  className="absolute top-4 right-1 w-7 h-7 flex items-center justify-center bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition"
                >
                  -
                </button>

                {msg.isIdea && (
                  <button
                    onClick={() => goToLandingPage(msg.text)}
                    className="mt-1 px-2 py-1 bg-green-500 rounded hover:bg-green-600 text-white text-sm"
                  >
                    Generate Landing Page
                  </button>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white rounded-lg shadow-md p-4">
        <div className="flex-1 overflow-y-auto space-y-4 mb-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div className="max-w-full md:max-w-md">
                <p
                  className={`inline-block p-3 rounded-2xl break-words shadow ${
                    msg.sender === "user"
                      ? "bg-indigo-500 text-white"
                      : msg.isError
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {msg.text}
                </p>
                <p className="text-xs text-gray-400 mt-1 text-right">
                  {msg.timestamp}
                </p>
                {msg.isIdeaReply && (
                  <button
                    onClick={() => goToLandingPage(msg.text)}
                    className="mt-1 px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm"
                  >
                    Create Landing Page
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <p className="text-gray-500 text-center italic animate-pulse">
              Thinking...
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            className="flex-1 border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Type your question or idea..."
          />
          <button
            onClick={sendMessage}
            disabled={loading || !inputMessage.trim()}
            className="px-4 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
