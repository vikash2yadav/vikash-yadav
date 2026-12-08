import React, { useState, useEffect, useRef } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import { profileInfo } from "../../constant/sampleData";

const SUGGESTED_QUESTIONS = [
  { id: 1, text: "What technologies do you specialize in?" },
  { id: 2, text: "Tell me about your featured projects" },
  { id: 3, text: "What is your educational background?" },
  { id: 4, text: "How can I download your resume?" },
  { id: 5, text: "What roles are you looking for?" },
  { id: 6, text: "How can I contact Vikash?" },
];

const getAssistantReply = (messageText) => {
  const q = messageText.toLowerCase();

  if (q.includes("hello") || q.includes("hi ") || q === "hi" || q.includes("hey")) {
    return `Hello! I'm ${profileInfo.name}'s portfolio assistant. Ask me about his tech stack, projects, education, resume, or availability.`;
  }
  if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
    return "Vikash's featured live projects include the Task & Finance Manager (React, Node.js, Express, MongoDB) at task-web-hcsi.onrender.com and this Developer Portfolio Platform built with React, Tailwind CSS, and EmailJS. Check the Projects section for live links.";
  }
  if (
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("skill") ||
    q.includes("typescript") ||
    q.includes("javascript")
  ) {
    return "Vikash specializes in the MERN stack—React.js, Node.js, Express.js, and MongoDB—along with JavaScript (ES6+), TypeScript, Tailwind CSS, Material UI, MySQL, and Swagger/OpenAPI.";
  }
  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("mca") ||
    q.includes("bca") ||
    q.includes("college")
  ) {
    return "Vikash is completed his Master of Computer Applications (M.C.A., 2023–2026) at Sabarmati University after completing his B.C.A. (7.0 SGPA) at Navgujarat College of Computer Applications, Ahmedabad.";
  }
  if (q.includes("resume") || q.includes("cv") || q.includes("hire")) {
    return "You can download Vikash's resume anytime using the 'Resume' button in the top navigation bar or the 'Download CV' button in the Hero and About sections.";
  }
  if (
    q.includes("role") ||
    q.includes("looking for") ||
    q.includes("available") ||
    q.includes("opportunity") ||
    q.includes("job")
  ) {
    return "Vikash is open to Full-Stack Developer and Frontend Engineer opportunities (remote or Ahmedabad/on-site), particularly roles working with React, Node.js, and modern JavaScript/TypeScript.";
  }
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("reach") ||
    q.includes("whatsapp")
  ) {
    return `You can reach Vikash directly via the Contact form on this page, by email at ${profileInfo.email}, or by phone/WhatsApp at ${profileInfo.phone}.`;
  }
  if (q.includes("thank") || q.includes("bye")) {
    return "You're welcome! Feel free to reach out anytime via the Contact section. Have a great day!";
  }

  return "I can answer questions about Vikash's skills, featured projects, M.C.A./B.C.A. education, resume, and contact details. Try one of the quick questions below or use the Contact form to message him directly.";
};

const AIChatInterface = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I'm Vikash's portfolio assistant. Ask a question or choose a topic below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bodyRef = useRef(null);

  const sendMessage = (messageText) => {
    if (isLoading || !messageText.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: messageText }]);
    setIsLoading(true);

    setTimeout(() => {
      const reply = getAssistantReply(messageText);
      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
      setIsLoading(false);
    }, 350);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input.trim();
    setInput("");
    sendMessage(text);
  };

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="fixed bottom-20 right-5 z-50 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-900 px-4 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600">
            <SmartToyOutlinedIcon fontSize="small" />
          </span>
          <div>
            <h3 className="text-sm font-bold leading-none">
              Portfolio Assistant
            </h3>
            <p className="mt-1 text-[11px] text-slate-300">
              Instant Q&amp;A about Vikash
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="rounded-lg p-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <CloseRoundedIcon fontSize="small" />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={bodyRef}
        className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4"
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                msg.role === "user"
                  ? "rounded-br-sm bg-slate-900 text-white"
                  : "rounded-bl-sm border border-slate-200 bg-white text-slate-700 shadow-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-400">
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto border-t border-slate-100 bg-white px-3 py-2.5">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q.id}
            type="button"
            disabled={isLoading}
            onClick={() => sendMessage(q.text)}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
          >
            {q.text}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
      >
        <input
          type="text"
          placeholder="Ask about skills, projects, CV..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:bg-white focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors hover:bg-rose-600 disabled:opacity-40"
        >
          <SendRoundedIcon sx={{ fontSize: 16 }} />
        </button>
      </form>
    </div>
  );
};

export default AIChatInterface;
