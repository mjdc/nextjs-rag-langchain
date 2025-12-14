'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useChat } from 'ai/react';
import { useRef, useEffect } from 'react';

interface ChatProps {
  endpoint?: string;
  title?: string;
  placeholder?: string;
}

export function Chat({
  endpoint = 'api/ex4',
  title = 'LangChain Chat',
  placeholder = 'Type your question here...',
}: ChatProps) {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: endpoint,
    onError: (e) => {
      console.error('Chat error:', e);
    },
  });

  const chatParent = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const domNode = chatParent.current;
    if (domNode) {
      domNode.scrollTop = domNode.scrollHeight;
    }
  }, [messages]);

  return (
    <main className="flex flex-col w-full h-screen max-h-dvh bg-background">
      <header className="p-4 border-b w-full max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold">{title}</h1>
      </header>

      <section className="p-4">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-3xl mx-auto items-center"
        >
          <Input
            className="flex-1 min-h-[40px]"
            placeholder={placeholder}
            type="text"
            value={input}
            onChange={handleInputChange}
          />
          <Button className="ml-2" type="submit">
            Submit
          </Button>
        </form>
      </section>

      <section className="container px-0 pb-10 flex flex-col flex-grow gap-4 mx-auto max-w-3xl">
        <ul
          ref={chatParent}
          className="h-1 p-4 flex-grow bg-muted/50 rounded-lg overflow-y-auto flex flex-col gap-4"
        >
          {messages.map((m) => (
            <li
              key={m.id}
              className={m.role === 'user' ? 'flex flex-row' : 'flex flex-row-reverse'}
            >
              <div
                className={`rounded-xl p-4 bg-background shadow-md flex ${
                  m.role === 'user' ? '' : 'w-3/4'
                }`}
              >
                <p className="text-primary">{m.content}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
