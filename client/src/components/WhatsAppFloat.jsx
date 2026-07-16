import React from 'react';
import { Wrench } from 'lucide-react';

export default function WhatsAppFloat({ setCurrentPage }) {
  const phoneNumber = '+919059656906';
  const defaultMessage = encodeURIComponent('Hello Drisha Platform Support, I am visiting your store website and would like to make an inquiry.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Floating Book Service Button */}
      <button
        onClick={() => setCurrentPage?.('services')}
        className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 transition-all hover:scale-105 duration-200 border border-orange-400"
        title="Book verified professionals now"
      >
        <Wrench className="w-4 h-4 animate-bounce" />
        <span>Book Service</span>
        <span className="bg-white text-orange-600 font-extrabold text-[8px] px-1 rounded-full animate-pulse">NEW</span>
      </button>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 duration-200 w-12 h-12 ml-auto"
        title="Direct Inquiry via WhatsApp"
      >
        <WhatsAppIcon className="w-5.5 h-5.5" />
      </a>
    </div>
  );
}

function WhatsAppIcon(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.004 2c-5.518 0-9.996 4.477-9.996 9.996 0 1.764.459 3.486 1.332 5.008L2 22l5.176-1.359c1.472.802 3.125 1.226 4.823 1.226 5.517 0 9.996-4.477 9.996-9.996C22.004 6.477 17.525 2 12.004 2zm0 1.666c4.602 0 8.33 3.728 8.33 8.33s-3.728 8.33-8.33 8.33c-1.579 0-3.11-.448-4.437-1.297l-.317-.189-3.076.807.822-2.996-.208-.33c-.918-1.455-1.402-3.141-1.402-4.872 0-4.602 3.728-8.33 8.33-8.33zm-3.61 4.721c-.198 0-.397.042-.562.155-.262.18-.506.467-.621.75-.246.607-.066 1.346.223 1.954.545 1.15 1.326 2.193 2.26 3.037 1.056.953 2.27 1.71 3.593 2.186.483.174 1.033.262 1.542.122.453-.125.864-.476.994-.92.115-.395-.018-.809-.272-1.109-.166-.195-.445-.295-.694-.378-.453-.153-.91-.321-1.344-.515-.17-.076-.356-.057-.506.05-.183.13-.342.29-.49.46-.145.166-.372.221-.577.13-.679-.304-1.304-.73-1.83-1.25-.52-.526-.946-1.151-1.25-1.83-.09-.205-.036-.432.13-.578.17-.148.33-.307.46-.49.108-.15.127-.336.05-.506-.194-.434-.362-.89-.515-1.344-.083-.249-.183-.528-.378-.694-.15-.126-.339-.186-.53-.186z"/>
    </svg>
  );
}
