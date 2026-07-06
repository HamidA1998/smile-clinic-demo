"use client";

import Link from "next/link";
import {FormEvent, useState} from "react";

type Message = {
  role: "assistant" | "user";
  content: string;
};

type AssistantPayload = {
  ok: boolean;
  answer: string;
  suggestedReplies?: string[];
  cta?: {label: string; href: string};
};

const initialMessages: Message[] = [
  {
    role: "assistant",
    content:
      "I can help with booking, emergency triage, cosmetic treatment questions, finance-fit routing, or arranging a call-back.",
  },
];

const quickPrompts = [
  "I need an emergency appointment",
  "I want Invisalign or whitening",
  "Can someone call me back?",
];

export function AiChatAssistant() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>(quickPrompts);
  const [cta, setCta] = useState<{label: string; href: string} | null>({
    label: "Open booking page",
    href: "/booking",
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submitMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((current) => [...current, {role: "user", content: trimmed}]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: trimmed}),
      });

      const payload = (await response.json()) as AssistantPayload;
      if (!response.ok || !payload.ok) {
        throw new Error("The assistant could not respond just now.");
      }

      setMessages((current) => [...current, {role: "assistant", content: payload.answer}]);
      setSuggestedReplies(payload.suggestedReplies ?? quickPrompts);
      setCta(payload.cta ?? null);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "The assistant is unavailable right now. You can still use the booking page or send an enquiry directly.",
        },
      ]);
      setSuggestedReplies(quickPrompts);
      setCta({label: "Send an enquiry", href: "/contact"});
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitMessage(input);
  };

  return (
    <div className={`chat-widget${isOpen ? " chat-widget-open" : ""}`}>
      <button className="chat-trigger" type="button" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "Close concierge" : "AI concierge"}
      </button>

      {isOpen ? (
        <aside className="chat-panel">
          <div className="chat-panel-header">
            <p className="eyebrow">AI front desk</p>
            <h2>Ask about booking, urgency, fees, or the right consultation.</h2>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div className={`chat-bubble chat-bubble-${message.role}`} key={`${message.role}-${index}`}>
                {message.content}
              </div>
            ))}
            {isLoading ? <div className="chat-bubble chat-bubble-assistant">Thinking...</div> : null}
          </div>

          <div className="chat-prompts">
            {suggestedReplies.map((prompt) => (
              <button key={prompt} type="button" onClick={() => void submitMessage(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question"
            />
            <button className="button" type="submit" disabled={isLoading}>
              Send
            </button>
          </form>

          {cta ? (
            <Link className="chat-cta" href={cta.href}>
              {cta.label}
            </Link>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
