"use client";

import { chatbotProvidesInformation } from "@/ai/flows/chatbot-provides-information";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Bot, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Message = {
  author: "user" | "bot";
  text: string;
};

export default function ChatbotInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      author: "bot",
      text: "Hola, soy tu asistente de Punto Violeta. Estoy aquí para proporcionarte información anónima, segura y verificada. ¿Cómo puedo ayudarte hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const botAvatar = PlaceHolderImages.find((img) => img.id === "chatbot-avatar")?.imageUrl;
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar")?.imageUrl;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { author: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await chatbotProvidesInformation({ query: input });
      const botMessage: Message = { author: "bot", text: result.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        author: "bot",
        text: "Lo siento, ha ocurrido un error. Por favor, intenta de nuevo más tarde.",
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error("Error calling chatbot AI:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: "smooth",
        });
    }
  }, [messages]);

  return (
    <div className="flex h-full flex-col rounded-lg border bg-card shadow-lg">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn("flex items-start gap-3", {
                "justify-end": message.author === "user",
              })}
            >
              {message.author === "bot" && (
                <Avatar className="h-8 w-8">
                  {botAvatar ? <AvatarImage src={botAvatar} alt="Bot" /> : null}
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-md rounded-lg px-4 py-3 text-sm shadow",
                  {
                    "bg-primary text-primary-foreground": message.author === "user",
                    "bg-muted": message.author === "bot",
                  }
                )}
              >
                <p style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
              </div>
              {message.author === "user" && (
                 <Avatar className="h-8 w-8">
                  {userAvatar ? <AvatarImage src={userAvatar} alt="User" /> : null}
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {isLoading && (
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                 {botAvatar ? <AvatarImage src={botAvatar} alt="Bot" /> : null}
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
              </Avatar>
              <div className="bg-muted rounded-lg px-4 py-3 text-sm shadow flex items-center space-x-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground"></span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground delay-150"></span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground delay-300"></span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t p-4">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu consulta aquí..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-5 w-5" />
            <span className="sr-only">Enviar</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
