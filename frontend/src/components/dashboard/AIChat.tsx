import { useState } from "react";
import { Bot, Send, X } from "lucide-react";


export default function AIChat() {

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "Hi Akash 👋 I am ABEXUS AI Assistant. How can I help you?"
    }
  ]);


  const sendMessage = () => {

    if(!message.trim()) return;


    setChat([
      ...chat,
      {
        role:"user",
        text:message
      },
      {
        role:"ai",
        text:"I analyzed your request. AI insights will be generated soon 🤖"
      }
    ]);


    setMessage("");

  };


  return (
    <>

      {/* Floating Button */}

      {!open && (

        <button
          onClick={()=>setOpen(true)}
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-cyan-500
            text-white
            shadow-xl
            hover:scale-110
            transition
          "
        >

          <Bot size={30}/>

        </button>

      )}



      {/* Chat Window */}

      {open && (

        <div
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-[450px]
            w-[350px]
            flex-col
            rounded-3xl
            border
            border-white/10
            bg-[#050816]
            text-white
            shadow-2xl
          "
        >


          {/* Header */}

          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-white/10
              p-5
            "
          >

            <div className="flex items-center gap-3">

              <Bot className="text-cyan-400"/>

              <h2 className="font-bold">
                ABEXUS AI
              </h2>

            </div>


            <button
              onClick={()=>setOpen(false)}
            >
              <X/>
            </button>


          </div>




          {/* Messages */}

          <div
            className="
              flex-1
              space-y-3
              overflow-y-auto
              p-5
            "
          >

            {chat.map((item,index)=>(

              <div
                key={index}
                className={`
                  rounded-xl
                  p-3
                  ${
                    item.role==="user"
                    ?
                    "ml-8 bg-cyan-500"
                    :
                    "mr-8 bg-white/10"
                  }
                `}
              >

                {item.text}

              </div>

            ))}


          </div>




          {/* Input */}

          <div
            className="
              flex
              gap-2
              border-t
              border-white/10
              p-4
            "
          >

            <input
              value={message}
              onChange={(e)=>setMessage(e.target.value)}
              placeholder="Ask AI..."
              className="
                flex-1
                rounded-xl
                bg-white/10
                px-4
                outline-none
              "
            />


            <button
              onClick={sendMessage}
              className="
                rounded-xl
                bg-cyan-500
                p-3
              "
            >

              <Send size={20}/>

            </button>


          </div>


        </div>

      )}

    </>
  );
}