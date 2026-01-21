'use client';

import { useState, useRef, useEffect } from "react";

type Message = {
  type: "ai" | "user";
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: "ai",
      text: "你好，我是AI助手，有什么可以帮您？",
    },
    {
      type: "user",
      text: "你好！你可以做什么？",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    // 添加用户消息
    setMessages((msgs) => [...msgs, { type: "user", text }]);
    setInput("");

    // 1秒后AI回复
    setTimeout(() => {
      setMessages((msgs) => [
        ...msgs,
        {
          type: "ai",
          text: `我已收到你的指令：${text}。现在的我还在学习中，很快就能真正为你服务！`,
        },
      ]);
    }, 1000);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-tr from-[#0f2027] via-[#2c5364] to-[#232526] relative overflow-hidden">
      {/* 未来感动效光圈 */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full blur-3xl opacity-30
          bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse" />
        <div className="absolute left-1/3 top-3/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] rounded-full blur-2xl opacity-20
          bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-blue-400 animate-pulse" />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-lg mb-12 tracking-tight">
          AI 未来智能官网
        </h1>
        <div className="w-[350px] sm:w-[420px] md:w-[480px] h-[540px] bg-gradient-to-br from-[#20242b]/80 to-[#13161a]/80 border border-[#31343b] rounded-3xl shadow-xl flex flex-col overflow-hidden backdrop-blur-md">
          {/* 聊天记录区域 */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" style={{background: "linear-gradient(135deg, rgba(22,24,29,0.96) 80%, rgba(40,40,55,0.92) 100%)"}}>
            {messages.map((msg, idx) =>
              msg.type === "ai" ? (
                <div className="flex items-start" key={idx}>
                  <div className="rounded-xl px-4 py-2 bg-gradient-to-tr from-[#232526] to-[#2c2d35] text-gray-200 shadow-inner border border-[#29292f] text-sm max-w-[80%]">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-end" key={idx}>
                  <div className="rounded-xl px-4 py-2 bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-black font-semibold shadow border border-yellow-700 text-sm max-w-[80%]">
                    {msg.text}
                  </div>
                </div>
              )
            )}
            <div ref={messagesEndRef} />
          </div>
          {/* 底部输入框区域 */}
          <form
            className="flex items-center p-4 border-t border-[#2f2b36] bg-gradient-to-t from-[#1b1b23]/90 to-transparent"
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            <input
              type="text"
              className="flex-1 px-4 py-2 rounded-full bg-black/60 text-gray-200 placeholder-gray-400 border border-[#35313a] focus:outline-none focus:ring-2 focus:ring-yellow-400/50 shadow-inner transition"
              placeholder="输入你的问题……"
              value={input}
              onChange={e => setInput(e.target.value)}
              autoFocus
            />
            <button
              type="submit"
              className="ml-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-700 text-gray-900 font-semibold shadow-lg hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition"
              tabIndex={0}
              disabled={input.trim() === ""}
            >
              发送
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}