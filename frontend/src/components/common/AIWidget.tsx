import { Bot, MessageCircle } from "lucide-react";

export default function AIWidget() {
  return (
    <div className="fixed bottom-8 right-8 z-50">

      {/* Chat Bubble */}
      <div className="mb-4 w-72 rounded-2xl border border-cyan-500/20 bg-[#111827]/90 p-4 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500">
            <Bot size={20} className="text-white" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              ABEXUS AI
            </h3>

            <p className="text-sm text-gray-400">
              How can I help you today?
            </p>
          </div>
        </div>

        <button
          className="
            mt-4
            w-full
            rounded-xl
            bg-cyan-500
            py-3
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
          "
        >
          Start Chat
        </button>
      </div>

      {/* Floating Button */}
      <button
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          bg-cyan-500
          shadow-xl
          transition
          hover:scale-110
        "
      >
        <MessageCircle size={30} className="text-white" />
      </button>

    </div>
  );
}