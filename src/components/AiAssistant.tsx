import React, { useState, useEffect } from "react";
import { Bot, X, Send, CheckCircle, Lock } from "lucide-react";

// ✅ IMPORT YOUR LOCAL IMAGE
import profileImage from "@/assets/AIsupport.png"; 

interface AiAssistantProps {
  telegramUsername: string;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ telegramUsername }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  
  // ✅ STATE: Track if user has already contacted
  const [hasContacted, setHasContacted] = useState(false);

  useEffect(() => {
    // 1. Check Local Storage when the component loads
    const alreadyContacted = localStorage.getItem("kumacon_chat_session");
    if (alreadyContacted) {
      setHasContacted(true);
    }

    // 2. Only show tooltip if they haven't contacted us yet
    if (!alreadyContacted) {
        const timer = setTimeout(() => {
            if (!isOpen) setShowTooltip(true);
        }, 3000);
        return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const telegramLink = `https://t.me/${telegramUsername}`;

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) setShowTooltip(false);
  };

  // ✅ HANDLER: Lock the chat after one click
  const handleStartChat = () => {
    localStorage.setItem("kumacon_chat_session", "true");
    setHasContacted(true);
    
    // Optional: Close the chat window automatically after 2 seconds
    setTimeout(() => {
        setIsOpen(false);
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* ✅ CHAT WINDOW */}
      <div 
        className={`
          mb-4 w-[320px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden
          transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom-right transform
          ${isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-10 pointer-events-none hidden"}
        `}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 p-4 flex justify-between items-center text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 p-1 border-2 border-white/20 shadow-sm overflow-hidden">
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                </div>
                {/* Status Dot: Green if available, Gray if locked */}
                <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-blue-600 rounded-full ${hasContacted ? 'bg-gray-400' : 'bg-green-500'}`}></span>
            </div>
            
            <div>
                <p className="font-bold text-sm leading-tight">KumaCon Support</p>
                <p className="text-[10px] text-blue-100 opacity-90">
                    {hasContacted ? "Session Active" : "Always Active"}
                </p>
            </div>
          </div>

          <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 bg-slate-50 dark:bg-slate-950/50">
          
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-white p-1 border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden mt-1 flex-shrink-0">
                <img src={profileImage} alt="Agent" className="w-full h-full object-cover" />
             </div>
             
             <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none text-sm text-slate-700 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-700">
               <p className="font-bold text-blue-600 dark:text-blue-400 text-xs mb-2">KumaCon Support</p>
               
               {hasContacted ? (
                 // ✅ MESSAGE IF ALREADY CONTACTED
                 <div className="text-slate-500">
                    <p className="text-slate-800 dark:text-white font-medium">Session Started.</p>
                    <p className="mt-1">
                        You have already opened a communication channel. Please check your Telegram app to continue the conversation.
                    </p>
                    <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
                        <Lock size={10} /> One session per visitor allowed.
                    </p>
                 </div>
               ) : (
                 // ✅ NORMAL MESSAGE
                 <div>
                    <p className="leading-relaxed">
                        Hello! 👋 Welcome to <br />
                        <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                            KumaCon General Construction & Water Works.
                        </span>
                    </p>
                    <br/>
                    <p>
                        I am here to help you. Click below to chat with me on Telegram!
                    </p>
                 </div>
               )}
             </div>
          </div>

          {/* ✅ DYNAMIC BUTTON */}
          {hasContacted ? (
            // DISABLED STATE (User has already clicked)
            <button 
                disabled
                className="flex items-center justify-center gap-2 w-full py-3 bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed rounded-xl font-medium transition-all"
            >
                <span>Connection Initiated</span>
                <CheckCircle size={16} />
            </button>
          ) : (
            // ACTIVE STATE (User has NOT clicked yet)
            <a 
                href={telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleStartChat} // 👈 Triggers the lock
                className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5"
            >
                <span>Start Chat on Telegram</span>
                <Send size={16} />
            </a>
          )}
          
          <div className="text-center">
            <p className="text-[10px] text-slate-400">Powered by Telegram • Single Session Secure</p>
          </div>

        </div>
      </div>

      {/* FLOATING BUTTON */}
      <button
        onClick={toggleChat}
        className={`
            group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl transition-transform duration-300 
            ${hasContacted 
                ? "bg-slate-500 hover:scale-100" // Gray if used
                : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-110 hover:shadow-blue-500/50" // Blue if active
            } text-white
        `}
      >
        {/* Only show green dot if NOT contacted yet */}
        {!hasContacted && (
            <span className="absolute top-0 right-0 md:top-1 md:right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full z-20"></span>
        )}
        
        {isOpen ? (
            <X size={28} className="relative z-10" />
        ) : (
            <Bot size={28} className="relative z-10" />
        )}

        {/* Only ping/pulse if NOT contacted yet */}
        {!isOpen && !hasContacted && (
            <span className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping"></span>
        )}
      </button>

      {/* TOOLTIP (Only shows if NOT contacted yet) */}
      <div 
        className={`
          absolute bottom-20 right-0 mb-2 w-max
          bg-white dark:bg-slate-800 text-slate-800 dark:text-white 
          px-4 py-2 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700
          transition-all duration-300 origin-bottom-right
          ${showTooltip && !isOpen && !hasContacted ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-4 pointer-events-none"}
        `}
      >
        <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Chat with KumaCon Support!</span>
            <button 
                onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}
                className="text-slate-400 hover:text-red-500"
            >
                <X size={12} />
            </button>
        </div>
        <div className="absolute -bottom-1 right-6 w-3 h-3 bg-white dark:bg-slate-800 transform rotate-45 border-r border-b border-slate-100 dark:border-slate-700"></div>
      </div>

    </div>
  );
};

export default AiAssistant;