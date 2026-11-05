"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";

type ChatMessage = {
  id: string;
  role: "you" | "Bunbun";
  text: string;
};

export function BunbunPrompt() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submittedQuestion = question.trim();
    if (!submittedQuestion || isSending) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "you", text: submittedQuestion },
    ]);
    setQuestion("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: submittedQuestion,
          history: messages.slice(-8).map(({ role, text }) => ({
            role: role === "you" ? "user" : "assistant",
            content: text,
          })),
        }),
      });
      const result: unknown = await response.json();

      if (
        typeof result !== "object" ||
        result === null ||
        !("answer" in result) ||
        typeof result.answer !== "string"
      ) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Bunbun couldn't connect right now. Please try again in a moment.";
        throw new Error(message);
      }

      const answer = result.answer;
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "Bunbun", text: answer },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Bunbun couldn't connect right now. Please try again in a moment.",
      );
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <section className="bunbun" aria-label="Ask Bunbun">
      <button
        className="bunbun-intro"
        type="button"
        aria-label="Ask Bunbun about Sunnie's professional work"
        onClick={() => inputRef.current?.focus()}
      >
        <span className="bunbun-icon">
          <Image src="/images/bunbun.svg" alt="" width={54} height={46} />
        </span>
        <Image
          src="/images/speech-bubble.svg"
          alt=""
          width={85}
          height={58}
          className="speech-bubble"
        />
        <span className="speech-bubble-copy" aria-hidden="true">
          hi! ask me
          <br />
          anything
        </span>
      </button>

      <form className="bunbun-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="bunbun-question">
          Ask Bunbun a question
        </label>
        <input
          id="bunbun-question"
          ref={inputRef}
          name="question"
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="ask bunbun!"
          autoComplete="off"
          maxLength={600}
          disabled={isSending}
        />
        <button
          type="submit"
          aria-label={
            isSending ? "Bunbun is answering" : "Send question to Bunbun"
          }
          disabled={!question.trim() || isSending}
        >
          <Image
            src="/images/send-arrow.svg"
            alt=""
            width={27}
            height={27}
          />
        </button>
      </form>

      {messages.length > 0 && (
        <div
          className="bunbun-conversation"
          role="log"
          aria-label="Bunbun conversation"
          aria-live="polite"
          aria-busy={isSending}
        >
          {messages.map((message) => (
            <p
              className={`chat-message chat-${message.role.toLowerCase()}`}
              key={message.id}
            >
              <strong>{message.role}:</strong> {message.text}
            </p>
          ))}
        </div>
      )}
      {isSending && (
        <p className="bunbun-status" role="status">
          Bunbun is thinking...
        </p>
      )}
      {error && (
        <p className="bunbun-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
