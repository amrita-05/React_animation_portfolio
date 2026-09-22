import React, { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AIChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm Amrita's AI assistant. How can I help you?"
    }
  ]);

  const suggestions = [
    "Tell me about Amrita",
    "What are her skills?",
    "Show me her projects"
  ];

  const handleSend = (text = message) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage) return;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: trimmedMessage
      },
      {
        type: "bot",
        text:
          "Thanks for your message! I'm currently a frontend demo. AI responses will be connected later."
      }
    ]);

    setMessage("");
  };

  const handleSuggestion = (suggestion) => {
    handleSend(suggestion);
  };

  return (
    <>
      {/* AI FLOATING BUTTON */}
      <motion.button
        className="ai-chat-button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={25} />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Bot size={25} />
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && <span className="ai-status-dot" />}
      </motion.button>

      {/* CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-chat-window"
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.95
            }}
            transition={{
              duration: 0.3
            }}
          >

            {/* HEADER */}
            <div className="ai-chat-header">

              <div className="ai-header-info">
                <div className="ai-icon">
                  <Sparkles size={18} />
                </div>

                <div>
                  <h3>AI ASSISTANT</h3>
                  <span>Available to help</span>
                </div>
              </div>

              <button
                className="ai-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>

            </div>

            {/* MESSAGES */}
            <div className="ai-messages">

              {messages.map((item, index) => (
                <motion.div
                  key={index}
                  className={`ai-message ${item.type}`}
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                >
                  {item.text}
                </motion.div>
              ))}

            </div>

            {/* SUGGESTIONS */}
            {messages.length === 1 && (
              <div className="ai-suggestions">

                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSuggestion(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}

              </div>
            )}

            {/* INPUT */}
            <div className="ai-input-area">

              <input
                type="text"
                placeholder="Ask something..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
              />

              <button
                onClick={() => handleSend()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AIChatbox;