// //chatInterface.jsx:
// import { useState, useRef, useEffect } from "react";
// import { Send } from "lucide-react";
// import MessageBubble from "./MessageBubble";
// import OptionButton from "./OptionButton";
// import { chatOptions, getResponse } from "../data/chatData";
// import FeedbackForm from "./feedbackForm";

// export default function ChatInterface() {
//   const [userName, setUserName] = useState("");
//   const [isAskingName, setIsAskingName] = useState(true);
//   const [inputValue, setInputValue] = useState("");
//   const [messages, setMessages] = useState([
//     {
//       id: "1",
//       text: "👋 Hi! I am Diya!  May I know your name?",
//       sender: "bot",
//       timestamp: new Date(),
//     },
//   ]);

//   const [showFeedbackForm, setShowFeedbackForm] = useState(false);
//   const [currentOptions, setCurrentOptions] = useState([]);
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   const getTimeGreeting = () => {
//     const hour = new Date().getHours();

//     if (hour < 12) return "Good Morning";
//     if (hour < 17) return "Good Afternoon";
//     return "Good Evening";
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const handleOptionClick = (option) => {
//     // show user clicked option
//     setMessages((prev) => [
//       ...prev,
//       {
//         id: Date.now().toString(),
//         text: option.label,
//         sender: "user",
//         timestamp: new Date(),
//       },
//     ]);

//     // Feedback
//     if (option.id === "feedback") {
//       setCurrentOptions([]);

//       setTimeout(() => {
//         setMessages((prev) => [
//           ...prev,
//           {
//             id: Date.now().toString(),
//             text: "We’d love your feedback! ⭐",
//             sender: "bot",
//             timestamp: new Date(),
//           },
//         ]);
//         setShowFeedbackForm(true);
//       }, 500);

//       return;
//     }

//     // Normal responses
//     setTimeout(() => {
//       const response = getResponse(option.id);
//       if (!response) return;

//       setMessages((prev) => [
//         ...prev,
//         {
//           id: Date.now().toString(),
//           text: response.message,
//           sender: "bot",
//           timestamp: new Date(),
//         },
//       ]);

//       setCurrentOptions(response.options || chatOptions);
//     }, 600);
//   };

// const handleReset = () => {
//   setUserName("");
//   setIsAskingName(true);
//   setCurrentOptions([]);
//   setMessages([
//     {
//       id: Date.now().toString(),
//       text: "👋 Hi! I am Diya! May I know your name?",
//       sender: "bot",
//       timestamp: new Date(),
//     },
//   ]);
// };


//   return (
//     <>
//       <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
//         {messages.map((message) => (
//           <MessageBubble key={message.id} message={message} />
//         ))}

//         {currentOptions.length > 0 && (
//           <div className="space-y-2 animate-fadeIn">
//             {currentOptions.map((option) => (
//               <OptionButton
//                 key={option.id}
//                 option={option}
//                 onClick={() => handleOptionClick(option)}
//               />
//             ))}
//           </div>
//         )}
//         {showFeedbackForm && (
//           <FeedbackForm
//             onSubmit={({ rating, comment }) => {
//               console.log("Feedback:", rating, comment);

//               setMessages((prev) => [
//                 ...prev,
//                 {
//                   id: Date.now().toString(),
//                   text: `Thank you for your feedback! 🙏`,
//                   sender: "bot",
//                   timestamp: new Date(),
//                 },
//               ]);

//               setShowFeedbackForm(false);
//               setCurrentOptions(chatOptions);
//             }}
//           />
//         )}

//         <div ref={messagesEndRef} />
//       </div>

//       <div className="p-4 bg-white border-t border-gray-200">
//         {isAskingName ? (
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               if (!inputValue.trim()) return;

//               const greeting = getTimeGreeting();

//               setUserName(inputValue);

//               setMessages((prev) => [
//                 ...prev,
//                 {
//                   id: Date.now().toString(),
//                   text: inputValue,
//                   sender: "user",
//                   timestamp: new Date(),
//                 },
//                 {
//                   id: (Date.now() + 1).toString(),
//                   text: `${greeting} ${inputValue}! 👋`,
//                   sender: "bot",
//                   timestamp: new Date(),
//                 },
//                 {
//                   id: (Date.now() + 2).toString(),
//                   text: "How can I help you?",
//                   sender: "bot",
//                   timestamp: new Date(),
//                 },
//               ]);

//               setInputValue("");
//               setIsAskingName(false);
//               setCurrentOptions(chatOptions);
//             }}
//             className="flex gap-2"
//           >
//             <input
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               placeholder="Enter your name..."
//               className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500"
//             />
//             <button className="bg-green-600 text-white px-4 rounded-lg">
//               OK
//             </button>
//           </form>
//         ) : (
//           <button
//             onClick={handleReset}
//             className="w-full py-2 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium"
//           >
//             Start New Conversation
//           </button>
//         )}
//       </div>
//     </>
//   );
// }



import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import MessageBubble from "./MessageBubble";
import OptionButton from "./OptionButton";
import { chatOptions, getResponse } from "../data/chatData";
import FeedbackForm from "./feedbackForm";

export default function ChatInterface() {
  const [userName, setUserName] = useState("");
  const [isAskingName, setIsAskingName] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "👋 Hi! I am Diya!  May I know your name?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackCategory, setFeedbackCategory] = useState(null);
  const [currentOptions, setCurrentOptions] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionClick = (option) => {
    const userMessage = {
      id: Date.now().toString(),
      text: option.label,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Handle initial feedback click
    if (option.id === 'feedback') {
      setCurrentOptions([]);

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            text: 'We\'d love your feedback! ⭐',
            sender: 'bot',
            timestamp: new Date(),
          },
        ]);
        
        // Add category selection message after a brief delay
        setTimeout(() => {
          const categoryResponse = getResponse('feedback-category');
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              text: categoryResponse.message,
              sender: 'bot',
              timestamp: new Date(),
            },
          ]);
          setCurrentOptions(categoryResponse.options || []);
        }, 500);
      }, 500);

      return; 
    }

    // Handle feedback category selection (Rice or Oils)
    if (option.id === 'feedback-rice' || option.id === 'feedback-oils') {
      setCurrentOptions([]);
      
      setTimeout(() => {
        const response = getResponse(option.id);
        
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            text: response.message,
            sender: 'bot',
            timestamp: new Date(),
          },
        ]);
        
        // Show feedback form with the selected category
        if (response.showFeedbackForm) {
          setFeedbackCategory(response.category);
          setShowFeedbackForm(true);
        }
      }, 500);

      return;
    }

    // Handle other options
    setTimeout(() => {
      const response = getResponse(option.id);

      if (!response) return;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: response.message,
          sender: 'bot',
          timestamp: new Date(),
        },
      ]);

      setCurrentOptions(response.options || []);
    }, 600);
  };

  const handleReset = () => {
    setMessages([
      {
        id: Date.now().toString(),
        text: `Welcome Back ${userName}! How can I assist you today?`,
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
    setCurrentOptions(chatOptions);
    setShowFeedbackForm(false);
    setFeedbackCategory(null);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {currentOptions.length > 0 && (
          <div className="space-y-2 animate-fadeIn">
            {currentOptions.map((option) => (
              <OptionButton
                key={option.id}
                option={option}
                onClick={() => handleOptionClick(option)}
              />
            ))}
          </div>
        )}
        
        {showFeedbackForm && feedbackCategory && (
          <FeedbackForm
            selectedCategory={feedbackCategory}
            onSubmit={({ rating, comment, product }) => {
              console.log("Feedback:", { product, rating, comment });

              setMessages((prev) => [
                ...prev,
                {
                  id: Date.now().toString(),
                  text: `Thank you for your feedback! 🙏\n\n📦 Product: ${product.sku} - ${product.name}\n⭐ Rating: ${rating} ${rating === 1 ? 'star' : 'stars'}${comment ? `\n💬 Comment: ${comment}` : ''}`,
                  sender: "bot",
                  timestamp: new Date(),
                },
              ]);

              setShowFeedbackForm(false);
              setFeedbackCategory(null);
              setCurrentOptions(chatOptions);
            }}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        {isAskingName ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!inputValue.trim()) return;

              setUserName(inputValue);

              setMessages((prev) => [
                ...prev,
                {
                  id: Date.now().toString(),
                  text: inputValue,
                  sender: "user",
                  timestamp: new Date(),
                },
                {
                  id: (Date.now() + 1).toString(),
                  text: `Hi ${inputValue} 👋 Thank you for visiting Shrivriddhi. How can I help you?`,
                  sender: "bot",
                  timestamp: new Date(),
                },
              ]);

              setInputValue("");
              setIsAskingName(false);
              setCurrentOptions(chatOptions);
            }}
            className="flex gap-2"
          >
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter your name..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-600 text-white px-4 rounded-lg">
              <Send />
            </button>
          </form>
        ) : (
          <button
            onClick={handleReset}
            className="w-full py-2 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium"
          >
            Start New Conversation
          </button>
        )}
      </div>
    </>
  );
}