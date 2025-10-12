import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "नमस्ते 👋! मैं अस्तित्व न्याय पोर्टल का सहायक हूँ। मैं आपकी कैसे मदद कर सकता हूँ?" },
  ]);
  const [input, setInput] = useState("");

  // Generic chatbot response logic
  const handleResponse = (query) => {
    const lower = query.toLowerCase();

    if (lower.includes("पोर्टल") || lower.includes("astitva")) {
      return "अस्तित्व न्याय पोर्टल अनुसूचित जाति/जनजाति उम्मीदवारों के लिए शिकायत एवं निवारण प्लेटफॉर्म है।";
    } else if (lower.includes("शिकायत") || lower.includes("complaint")) {
      return "आप अपनी शिकायत पोर्टल के 'Register Complaint' सेक्शन में दर्ज कर सकते हैं। हमारी टीम जल्द कार्यवाही करेगी।";
    } else if (lower.includes("पंजीकरण") || lower.includes("register")) {
      return "आप पोर्टल पर नया खाता बनाकर DBT योजनाओं या शिकायत प्रबंधन तक पहुँच सकते हैं।";
    } else if (lower.includes("dbt") || lower.includes("योजना")) {
      return "DBT सेवाएं अनुसूचित जाति/जनजाति लाभार्थियों को सरकारी सहायता पारदर्शी तरीके से दिलाने के लिए हैं।";
    } else if (lower.includes("help") || lower.includes("सहायता")) {
      return "मैं आपकी सहायता के लिए यहाँ हूँ। आप शिकायत प्रक्रिया, DBT सेवाएं, या पोर्टल उपयोग के बारे में पूछ सकते हैं।";
    } else {
      return "माफ़ कीजिए, कृपया अपना प्रश्न थोड़ा स्पष्ट रूप से दोहराएँ 🙏।";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const botMessage = { sender: "bot", text: handleResponse(input) };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chatbot Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="bg-white w-80 sm:w-96 h-96 shadow-2xl rounded-lg flex flex-col border border-gray-300">
          <div className="flex justify-between items-center bg-blue-700 text-white p-3 rounded-t-lg">
            <h2 className="text-sm font-semibold">Nyay Sahyata</h2>
            <button onClick={() => setIsOpen(false)} className="text-white">
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`p-2 rounded-lg max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-blue-100 text-gray-800"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="flex border-t border-gray-300 p-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="अपना प्रश्न लिखें..."
              className="flex-1 text-sm p-2 border rounded-md outline-none"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
            >
              भेजें
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
