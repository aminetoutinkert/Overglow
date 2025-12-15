"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  sender: "user" | "bot";
  timestamp: Date;
  status?: "sent" | "delivered" | "read" | "error";
}

export default function ChatWidget() {
  const t = useTranslations("Contact");
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  // Check business hours
  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 6 = Saturday
      const hours = now.getHours();
      const isWeekday = day >= 1 && day <= 5; // Monday to Friday
      const isBusinessTime = hours >= 9 && hours < 18;

      setIsBusinessHours(isWeekday && isBusinessTime);
    };

    checkBusinessHours();
    const interval = setInterval(checkBusinessHours, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // Auto-close chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isExpanded && event.target instanceof Element && !event.target.closest(".chat-widget")) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExpanded]);

  // Auto-resize textarea
  useEffect(() => {
    if (isExpanded) {
      const textarea = document.querySelector(".chat-input") as HTMLElement;
      if (textarea) {
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    }
  }, [inputMessage, isExpanded]);

  // Initial greeting message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        addBotMessage(t("chatGreeting"));

        setTimeout(() => {
          addBotMessage(t("chatHelpQuestion"));
        }, 1000);
      }, 500);
    }
  }, [isOpen, messages.length, t]);

  // Add bot message with typing indicator
  const addBotMessage = (content: string) => {
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          content,
          sender: "bot",
          timestamp: new Date(),
          status: "delivered",
        },
      ]);

      // Auto-scroll to bottom
      setTimeout(() => {
        const chatContainer = document.querySelector(".chat-messages");
        if (chatContainer) {
          chatContainer.scrollTop = chatContainer.scrollHeight;
        }
      }, 100);
    }, 1500 + Math.random() * 1000); // Random delay for more natural feel
  };

  // Handle message sending
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");
    setIsLoading(true);
    setError(null);

    // Add user message immediately
    const newMessage: Message = {
      id: `user-${Date.now()}`,
      content: userMessage,
      sender: "user",
      timestamp: new Date(),
      status: "sent",
    };

    setMessages((prev) => [...prev, newMessage]);

    try {
      // Simulate API call to backend
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Auto-responder logic
      const lowerMessage = userMessage.toLowerCase();

      let botResponse = t("chatGenericResponse");

      if (
        lowerMessage.includes("price") ||
        lowerMessage.includes("prix") ||
        lowerMessage.includes("tarif")
      ) {
        botResponse = t("chatPricingResponse");
      } else if (
        lowerMessage.includes("hello") ||
        lowerMessage.includes("hi") ||
        lowerMessage.includes("bonjour") ||
        lowerMessage.includes("salut")
      ) {
        botResponse = t("chatGreetingsResponse");
      } else if (
        lowerMessage.includes("project") ||
        lowerMessage.includes("projet") ||
        lowerMessage.includes("website") ||
        lowerMessage.includes("site web")
      ) {
        botResponse = t("chatProjectResponse");
      } else if (
        lowerMessage.includes("hours") ||
        lowerMessage.includes("heure") ||
        lowerMessage.includes("schedule") ||
        lowerMessage.includes("horaire")
      ) {
        botResponse = isBusinessHours
          ? t("chatBusinessHoursResponse")
          : t("chatOutsideHoursResponse");
      } else if (
        lowerMessage.includes("thank") ||
        lowerMessage.includes("merci")
      ) {
        botResponse = t("chatThanksResponse");
      }

      addBotMessage(botResponse);
    } catch (error) {
      console.error("Error sending message:", error);
      setError(t("chatErrorMessage"));

      // Update message status to error
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: "error" } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle key press (Enter to send, Shift+Enter for new line)
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Format timestamp for display
  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Casablanca",
    });
  };

  // Toggle chat widget
  const toggleChat = () => {
    if (!isOpen) {
      setIsOpen(true);
      setUnreadCount(0);
    } else {
      setIsExpanded(!isExpanded);
    }
  };

  // Close chat
  const closeChat = () => {
    setIsExpanded(false);
    setTimeout(() => setIsOpen(false), 300);
  };

  // Handle new messages when chat is closed
  useEffect(() => {
    if (isOpen && !isExpanded && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.sender === "bot" && lastMessage.status === "delivered") {
        setUnreadCount((prev) => prev + 1);
      }
    }
  }, [messages, isOpen, isExpanded]);

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg flex items-center justify-center z-50 hover:shadow-xl transition-all duration-300"
          >
            <div className="relative">
              <MessageSquare className="w-8 h-8" />
              {unreadCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center"
                >
                  {unreadCount > 9 ? "9+" : unreadCount}
                </motion.div>
              )}
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={cn(
              "fixed bottom-6 right-6 w-full max-w-md bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden chat-widget",
              isExpanded ? "h-[500px] md:h-[600px]" : "h-16"
            )}
          >
            {/* Chat Header */}
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 flex items-center justify-between cursor-pointer"
              onClick={toggleChat}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    {t("chatWidgetTitle")}
                  </h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        isBusinessHours ? "bg-green-400" : "bg-amber-400"
                      }`}
                    />
                    <span className="text-xs text-blue-100">
                      {isBusinessHours ? t("chatOnline") : t("chatOffline")}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isExpanded && (
                  <span className="text-sm text-blue-100 hidden md:inline">
                    {t("chatMinimize")}
                  </span>
                )}
                <X
                  className="w-5 h-5 text-white hover:text-blue-100 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeChat();
                  }}
                />
              </div>
            </div>

            {/* Chat Messages */}
            <AnimatePresence mode="wait">
              {isExpanded ? (
                <motion.div
                  key="expanded-chat"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-[calc(100%-4rem)]"
                >
                  {/* Business Hours Notice */}
                  {!isBusinessHours && (
                    <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border-b border-amber-200 dark:border-amber-800">
                      <div className="flex items-center gap-2 text-sm text-amber-700 dark:text-amber-300">
                        <Clock className="w-4 h-4" />
                        <span>{t("chatOutsideHoursNotice")}</span>
                      </div>
                    </div>
                  )}

                  {/* Messages Container */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-messages">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "max-w-[80%] rounded-2xl p-4",
                          message.sender === "user"
                            ? "ml-auto bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-br-none"
                            : "bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-bl-none"
                        )}
                      >
                        <div className="whitespace-pre-wrap">
                          {message.content}
                        </div>
                        <div
                          className={cn(
                            "text-xs mt-1 flex items-center gap-1",
                            message.sender === "user"
                              ? "text-blue-100 justify-end"
                              : "text-zinc-500 dark:text-zinc-400"
                          )}
                        >
                          {message.sender === "user" &&
                            message.status === "error" && (
                              <AlertCircle className="w-3 h-3 text-red-300" />
                            )}
                          {message.sender === "user" &&
                            message.status === "sent" && (
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-200" />
                            )}
                          {message.sender === "user" &&
                            message.status === "delivered" && (
                              <CheckCircle className="w-3 h-3 text-blue-200" />
                            )}
                          <span>{formatTimestamp(message.timestamp)}</span>
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="max-w-[80%] bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-2xl rounded-bl-none p-4"
                      >
                        <div className="flex gap-1">
                          <div
                            className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0ms" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                            style={{ animationDelay: "150ms" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"
                            style={{ animationDelay: "300ms" }}
                          ></div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="px-4 pb-2">
                      <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>{error}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Input Area */}
                  <div className="p-4 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <textarea
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder={t("chatInputPlaceholder")}
                          className="chat-input w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white resize-none overflow-hidden transition-all duration-300"
                          rows={1}
                          disabled={isLoading || isTyping}
                        />
                      </div>
                      <Button
                        onClick={handleSendMessage}
                        disabled={isLoading || !inputMessage.trim() || isTyping}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Send className="w-5 h-5" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 text-center">
                      {t("chatResponseTimeNotice")}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="collapsed-chat"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center p-4"
                >
                  <div className="text-center">
                    <div className="text-blue-500 mb-2">
                      <MessageSquare className="w-8 h-8 mx-auto" />
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 font-medium">
                      {t("chatCollapsedTitle")}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      {t("chatCollapsedDescription")}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
