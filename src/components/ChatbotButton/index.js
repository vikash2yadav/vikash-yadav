import React from "react";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const ChatbotButton = ({ onToggleChat, isOpen = false }) => {
  return (
    <button
      type="button"
      onClick={onToggleChat}
      aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
    >
      {isOpen ? (
        <>
          <CloseRoundedIcon fontSize="small" />
          <span>Close</span>
        </>
      ) : (
        <>
          <ChatBubbleOutlineRoundedIcon fontSize="small" />
          <span>Ask AI</span>
        </>
      )}
    </button>
  );
};

export default ChatbotButton;
