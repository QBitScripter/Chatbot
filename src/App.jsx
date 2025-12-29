// // import { useState, useEffect } from 'react';
// // import { MessageCircle, Leaf, X } from 'lucide-react';
// // import ChatInterface from './components/ChatInterface';
// // import shrivriddhi from "./assets/shrivriddhi.png"

// // export default function App() {
// //   const [isChatOpen, setIsChatOpen] = useState(false);
// //   const [hasShownWelcome, setHasShownWelcome] = useState(false);

// //   useEffect(() => {
// //     setHasShownWelcome(true);
// //   }, []);


// //   return (

// //     <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
// //       {/* Demo background content */}
// //       <div className="max-w-6xl mx-auto">
// //         <div className="text-center mb-12">
// //           <div className="flex items-center justify-center gap-3 mb-4">
// //             <Leaf className="w-12 h-12 text-green-600" />
// //             <h1 className="text-4xl font-bold text-gray-800">Shrivriddhi</h1>
// //           </div>
// //           <p className="text-gray-600">Premium Rice & Oil Products</p>
// //         </div>
// //       </div>

// //       {/* Welcome popup with bounce animation, smoothly stops on hover */}
// //       {!isChatOpen && hasShownWelcome && (
// //         <div
// //           className="fixed bottom-32 right-12 bg-white rounded-2xl shadow-2xl p-4 max-w-xs border-2 border-green-500 transition-[transform] duration-500 ease-in-out animate-bounce hover:[animation-play-state:paused] group"
// //         >
// //           <button
// //             onClick={() => setHasShownWelcome(false)}
// //             className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
// //             aria-label="Close welcome popup"
// //           >
// //             ✕
// //           </button>
// //           <div className="flex items-start gap-3">
// //             <div className="bg-green-600 rounded-full p-2">
// //               <MessageCircle className="w-6 h-6 text-white" />
// //             </div>
// //             <div>
// //               <p className="font-semibold text-gray-800 mb-1">Hey! Welcome to Shrivriddhi Support!</p>
// //               <p className="text-sm text-gray-600">Ask us anything!</p>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Floating chat button */}
// //       {!isChatOpen && (
// //         <button onClick={() => setIsChatOpen(true)} className="fixed bottom-8 right-8 bg-green-600 text-white rounded-full p-5 shadow-xl hover:bg-green-700 transition-all hover:scale-110">
// //           <MessageCircle className="w-7 h-7" />
// //         </button>
// //       )}

// //       {/* Chat window */}
// //       {isChatOpen && (
// //         <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-xl shadow-2xl flex flex-col animate-slideUp">
// //           <div className="bg-green-600 text-white p-4 flex justify-between items-center rounded-t-xl">
// //             <div className="flex items-center gap-2">
// //               <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
// //               <span className="font-semibold">Diya - Shrivriddhi Assistant</span>
// //             </div>
// //             <button onClick={() => setIsChatOpen(false)} className="hover:bg-green-700 rounded-full p-1 transition-colors">
// //               <X className="w-5 h-5" />
// //             </button>
// //           </div>
// //           <ChatInterface onClose={() => setIsChatOpen(false)} />
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import { useState, useEffect } from 'react';
// import { MessageCircle, Leaf, X } from 'lucide-react';
// import ChatInterface from './components/ChatInterface';
// import Navbar from './components/Navbar';
// import shrivriddhi from "./assets/shrivriddhi.png"

// export default function App() {
//   const [isChatOpen, setIsChatOpen] = useState(false);
//   const [hasShownWelcome, setHasShownWelcome] = useState(false);

//   useEffect(() => {
//     setHasShownWelcome(true);
//   }, []);


//   return (
//     <div className="min-h-screen">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section with Background Image */}
//       <div 
//         className="min-h-screen bg-cover bg-center bg-no-repeat relative"
//         style={{
//           backgroundImage: `url(${shrivriddhi})`,
//           backgroundPosition: 'center',
//           backgroundSize: 'cover'
//         }}
//       >
//         {/* Optional overlay for better text visibility */}
//         <div className="absolute inset-0 bg-black/20"></div>
        
//         {/* Content */}
//         <div className="relative z-10 pt-24 px-8">
//           {/* Your main content here */}
//         </div>
//       </div>

//       {/* Welcome popup with bounce animation */}
//       {!isChatOpen && hasShownWelcome && (
//         <div
//           className="fixed bottom-32 right-12 bg-white rounded-2xl shadow-2xl p-4 max-w-xs border-2 border-green-500 transition-[transform] duration-500 ease-in-out animate-bounce hover:[animation-play-state:paused] group"
//         >
//           <button
//             onClick={() => setHasShownWelcome(false)}
//             className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
//             aria-label="Close welcome popup"
//           >
//             ✕
//           </button>
//           <div className="flex items-start gap-3">
//             <div className="bg-green-600 rounded-full p-2">
//               <MessageCircle className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <p className="font-semibold text-gray-800 mb-1">Hey! Welcome to Shrivriddhi Support!</p>
//               <p className="text-sm text-gray-600">Ask us anything!</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Floating chat button */}
//       {!isChatOpen && (
//         <button onClick={() => setIsChatOpen(true)} className="fixed bottom-8 right-8 bg-green-600 text-white rounded-full p-5 shadow-xl hover:bg-green-700 transition-all hover:scale-110">
//           <MessageCircle className="w-7 h-7" />
//         </button>
//       )}

//       {/* Chat window */}
//       {isChatOpen && (
//         <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-xl shadow-2xl flex flex-col animate-slideUp">
//           <div className="bg-green-600 text-white p-4 flex justify-between items-center rounded-t-xl">
//             <div className="flex items-center gap-2">
//               <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
//               <span className="font-semibold">Diya - Shrivriddhi Assistant</span>
//             </div>
//             <button onClick={() => setIsChatOpen(false)} className="hover:bg-green-700 rounded-full p-1 transition-colors">
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//           <ChatInterface onClose={() => setIsChatOpen(false)} />
//         </div>
//       )}



import { useState, useEffect } from 'react';
import { MessageCircle, Leaf, X, Menu } from 'lucide-react';
import shrivriddhi from "./assets/shrivriddhi.png";
import Hemraj_logo from "./assets/Hemraj_logo.png"

// Navbar Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    'Home',
    'About Us',
    'Products',
    'Media',
    'Dealer',
    'Gallery',
    'Recipes',
    'Contact Us'
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            {/* Logo Image - Replace src with your actual logo path */}
            <img 
              src={Hemraj_logo} 
              alt="Hemraj Logo" 
              className="h-12 w-auto object-contain"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t mt-4 animate-fadeIn">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// ChatInterface Component
const ChatInterface = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm Diya, your Shrivriddhi assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        text: "Thanks for your message! Our team will respond shortly with information about our premium rice and oil products.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                msg.sender === 'user'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-3">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          <button
            onClick={handleSend}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  useEffect(() => {
    setHasShownWelcome(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section with Background Image */}
      <div 
        className="min-h-screen bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `url(${shrivriddhi})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        {/* Optional overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Content */}
        <div className="relative z-10 pt-24 px-8">
          {/* Your main content here */}
        </div>
      </div>

      {/* Welcome popup with bounce animation */}
      {!isChatOpen && hasShownWelcome && (
        <div
          className="fixed bottom-32 right-12 bg-white rounded-2xl shadow-2xl p-4 max-w-xs border-2 border-green-500 transition-[transform] duration-500 ease-in-out animate-bounce hover:[animation-play-state:paused] group"
        >
          <button
            onClick={() => setHasShownWelcome(false)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
            aria-label="Close welcome popup"
          >
            ✕
          </button>
          <div className="flex items-start gap-3">
            <div className="bg-green-600 rounded-full p-2">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-1">Hey! Welcome to Shrivriddhi Support!</p>
              <p className="text-sm text-gray-600">Ask us anything!</p>
            </div>
          </div>
        </div>
      )}

      {/* Floating chat button */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)} 
          className="fixed bottom-8 right-8 bg-green-600 text-white rounded-full p-5 shadow-xl hover:bg-green-700 transition-all hover:scale-110"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}

      {/* Chat window */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-xl shadow-2xl flex flex-col animate-slideUp">
          <div className="bg-green-600 text-white p-4 flex justify-between items-center rounded-t-xl">
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
              <span className="font-semibold">Diya - Shrivriddhi Assistant</span>
            </div>
            <button 
              onClick={() => setIsChatOpen(false)} 
              className="hover:bg-green-700 rounded-full p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <ChatInterface onClose={() => setIsChatOpen(false)} />
        </div>
      )}
    </div>
  );
}