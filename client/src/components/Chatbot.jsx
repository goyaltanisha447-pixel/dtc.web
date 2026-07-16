import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { MessageSquare, X, Send, RotateCcw, ShoppingCart, ArrowRight, Bot, User, HelpCircle } from 'lucide-react';

export default function Chatbot({ setCurrentPage, setSelectedProductId }) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const { 
    chatHistory, 
    addChatMessage, 
    clearChatHistory, 
    addToCart,
    isChatOpen: isOpen,
    setIsChatOpen: setIsOpen
  } = useStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isOpen, isTyping]);

  const handleQuickQuestion = (text) => {
    handleSendMessage(text);
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    if (!textToSend) {
      setInputText('');
    }

    // Add user message
    const userMsg = {
      id: String(Date.now()),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    addChatMessage(userMsg);
    setIsTyping(true);

    // Process Bot reply after short delay
    setTimeout(async () => {
      const lower = text.toLowerCase();
      let reply = '';
      let products = [];

      try {
        if (lower.includes('handle') || lower.includes('pull') || lower.includes('closer') || lower.includes('hinge') || lower.includes('hardware') || lower.includes('bracket')) {
          const res = await fetch('http://localhost:5000/api/products?category=building-hardware');
          if (res.ok) products = await res.json();
          reply = 'Here are some premium Building Hardware options available in our Secunderabad showroom. You can view specifications or add to cart:';
        } else if (lower.includes('pipe') || lower.includes('valve') || lower.includes('fitting') || lower.includes('pvc') || lower.includes('cpvc')) {
          const res = await fetch('http://localhost:5000/api/products?category=pipes');
          if (res.ok) products = await res.json();
          reply = 'We offer industrial-grade PVC and CPVC pipes & fittings by Astral and Ashirvad. Check these matches:';
        } else if (lower.includes('solar') || lower.includes('panel') || lower.includes('renewable') || lower.includes('enersol')) {
          const res = await fetch('http://localhost:5000/api/products?vendor=CVR_ENERSOL');
          if (res.ok) products = await res.json();
          reply = 'CVR Enersol provides premium solar energy products and grid installations. Check out these services:';
        } else if (lower.includes('safe') || lower.includes('locker') || lower.includes('vault') || lower.includes('digital locker')) {
          const res = await fetch('http://localhost:5000/api/products?category=lockers');
          if (res.ok) products = await res.json();
          reply = 'Secure your home or commercial space with our smart electronic safes:';
        } else if (lower.includes('wire') || lower.includes('cable') || lower.includes('switch') || lower.includes('switchgear') || lower.includes('mcb')) {
          const res = await fetch('http://localhost:5000/api/products?search=cables'); // fall back search
          if (res.ok) {
            const data = await res.json();
            products = data.filter(p => p.subcategoryId.includes('wire') || p.subcategoryId.includes('swg'));
          }
          reply = 'Here are our heavy-duty wires, switches, and distribution boards:';
        } else if (lower.includes('location') || lower.includes('where') || lower.includes('address') || lower.includes('store') || lower.includes('office')) {
          reply = 'Our showroom is located in Secunderabad, Hyderabad. Physical products are shipped nationwide, and CVR Enersol rooftop solar installations are exclusively available within the Hyderabad region (pincodes starting with 500).';
        } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('number') || lower.includes('call') || lower.includes('gst')) {
          reply = 'Contact our director Bablu Sharma directly at **+91 90596 56906** or **+91 93470 33868**. Provide your GSTIN (**36DYCPS9656B1Z2**) at checkout to claim B2B input tax credits.';
        } else if (lower.includes('discount') || lower.includes('bulk') || lower.includes('wholesale')) {
          reply = 'Yes! We offer a **10% wholesale discount** on quantities of 10+ and a **20% contractor discount** on quantities of 50+. Simply add items to the cart and submit your inquiry!';
        } else {
          // Standard search
          const res = await fetch(`http://localhost:5000/api/products?search=${encodeURIComponent(text)}`);
          if (res.ok) {
            const matches = await res.json();
            if (matches.length > 0) {
              products = matches;
              reply = `I found these products matching "${text}" in our database:`;
            } else {
              reply = `Thank you for contacting Drisha Care. I couldn't find matches for "${text}". Try asking about "cables", "solar panels", "digital locks", "door handles", or "shipping coordinates".`;
            }
          } else {
            reply = 'My apologies, I had trouble reaching our database. Feel free to contact our customer care desk at +91 90596 56906.';
          }
        }
      } catch (err) {
        console.error('Chatbot error:', err);
        reply = 'I encountered a connection error. Please try again in a few moments.';
      }

      const botMsg = {
        id: String(Date.now() + 1),
        sender: 'bot',
        text: reply,
        products: products.slice(0, 4), // Limit cards
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      addChatMessage(botMsg);
      setIsTyping(false);
    }, 600);
  };

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentPage('details');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Chat Bubble Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 duration-200 group"
          title="Open Drisha Care Chatbot"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out text-xs font-semibold whitespace-nowrap group-hover:ml-2">
            Chat with Drisha Care
          </span>
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-secondary-500"></span>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[380px] h-[520px] bg-white rounded-2xl shadow-premium border border-slate-100 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          {/* Header */}
          <div className="bg-primary-600 text-white p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/10 p-2 rounded-lg">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight">Drisha Care</h3>
                <span className="text-[10px] text-primary-100 flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse"></span>
                  Online • Assistant
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button 
                onClick={clearChatHistory}
                className="p-1 hover:bg-white/10 rounded transition text-primary-200 hover:text-white"
                title="Reset Chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded transition text-primary-200 hover:text-white"
                title="Close"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {chatHistory.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-start gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.sender === 'user' ? 'bg-secondary-500 text-white' : 'bg-primary-100 text-primary-700'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>
                  
                  <div className="flex flex-col">
                    <div className={`rounded-2xl px-3.5 py-2 text-xs shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-secondary-500 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                      
                      {/* Embed Product Cards inside Chat Bubble */}
                      {msg.products && msg.products.length > 0 && (
                        <div className="mt-3.5 space-y-2.5 max-h-60 overflow-y-auto pr-1">
                          {msg.products.map((prod) => {
                            const images = prod.images ? prod.images.split(',') : [];
                            return (
                              <div 
                                key={prod.id} 
                                className="bg-slate-50 border border-slate-100 rounded-lg p-2 flex items-center justify-between gap-2.5 shadow-sm hover:border-primary-200 transition"
                              >
                                <div 
                                  onClick={() => handleProductClick(prod.id)}
                                  className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
                                >
                                  <img 
                                    src={images[0] || 'https://via.placeholder.com/40'} 
                                    alt={prod.name} 
                                    className="w-10 h-10 object-cover rounded border border-slate-100 shrink-0"
                                  />
                                  <div className="min-w-0 text-left">
                                    <div className="text-[11px] font-bold text-slate-800 truncate">{prod.name}</div>
                                    <div className="text-[10px] text-primary-600 font-bold">₹{prod.price.toLocaleString('en-IN')}</div>
                                  </div>
                                </div>
                                <button
                                  onClick={() => {
                                    addToCart(prod, 1);
                                    // Custom visual feedback
                                    const confirmMsg = {
                                      id: String(Date.now() + 10),
                                      sender: 'bot',
                                      text: `Added 1 unit of "${prod.name}" to your cart inquiry list!`,
                                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                    };
                                    addChatMessage(confirmMsg);
                                  }}
                                  className="bg-accent-500 hover:bg-accent-600 text-white p-1.5 rounded transition shrink-0"
                                  title="Add to cart"
                                >
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 self-start">{msg.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-3.5 py-3 shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions Panel */}
          <div className="px-3 py-2 bg-slate-100 border-t border-slate-200 flex gap-1.5 overflow-x-auto whitespace-nowrap no-scrollbar">
            <button 
              onClick={() => handleQuickQuestion('Show cables')}
              className="text-[10px] bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 font-semibold hover:border-primary-400 hover:text-primary-600 transition"
            >
              Cables / Wires
            </button>
            <button 
              onClick={() => handleQuickQuestion('Solar panel quotation')}
              className="text-[10px] bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 font-semibold hover:border-primary-400 hover:text-primary-600 transition"
            >
              Solar Quotes
            </button>
            <button 
              onClick={() => handleQuickQuestion('Check store address')}
              className="text-[10px] bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 font-semibold hover:border-primary-400 hover:text-primary-600 transition"
            >
              Showroom Location
            </button>
            <button 
              onClick={() => handleQuickQuestion('How to claim GST')}
              className="text-[10px] bg-white border border-slate-200 px-2.5 py-1 rounded-full text-slate-700 font-semibold hover:border-primary-400 hover:text-primary-600 transition"
            >
              GST compliance
            </button>
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-slate-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask Drisha Care..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition shrink-0 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
