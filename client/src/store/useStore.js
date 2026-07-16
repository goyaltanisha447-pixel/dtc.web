import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Cart state
      cart: [],
      addToCart: (product, quantity = 1) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);

        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            cart: [...currentCart, { ...product, quantity }],
          });
        }
      },
      removeFromCart: (productId) => {
        set({
          cart: get().cart.filter((item) => item.id !== productId),
        });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ cart: [] }),

      // Recently viewed products
      recentlyViewed: [],
      addToRecentlyViewed: (product) => {
        const currentRecently = get().recentlyViewed;
        // Filter out existing and keep only the latest 6
        const filtered = currentRecently.filter((item) => item.id !== product.id);
        set({
          recentlyViewed: [product, ...filtered].slice(0, 6),
        });
      },

      // Chatbot state
      chatHistory: [
        {
          id: '1',
          sender: 'bot',
          text: 'Hello! I am Drisha, your DTC & CVR virtual assistant. How can I help you today? You can ask me about cables, smart lighting, solar installation quote requests, or tracking your order!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
      addChatMessage: (message) => {
        set((state) => ({
          chatHistory: [...state.chatHistory, message],
        }));
      },
      clearChatHistory: () => {
        set({
          chatHistory: [
            {
              id: '1',
              sender: 'bot',
              text: 'Hello! I am Drisha, your DTC & CVR virtual assistant. How can I help you today? You can ask me about cables, smart lighting, solar installation quote requests, or tracking your order!',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ],
        });
      },

      // Active division tab ("dtc" or "cvr")
      activeDivision: 'dtc',
      setActiveDivision: (division) => set({ activeDivision: division }),

      // Navigation filter state
      selectedCategory: '',
      setSelectedCategory: (category) => set({ selectedCategory: category, selectedSubcategory: '' }),
      selectedSubcategory: '',
      setSelectedSubcategory: (subcategory) => set({ selectedSubcategory: subcategory }),

      // Chat open state
      isChatOpen: false,
      setIsChatOpen: (isOpen) => set({ isChatOpen: isOpen }),

      // User Authentication & Role State
      userRole: null, // null | 'user' | 'admin'
      userName: '',
      setUserRole: (role) => set({ userRole: role }),
      setUserName: (name) => set({ userName: name }),
      logout: () => set({ userRole: null, userName: '' }),
    }),
    {
      name: 'dtc-cvr-store', // localstorage key
      partialize: (state) => ({
        cart: state.cart,
        recentlyViewed: state.recentlyViewed,
        chatHistory: state.chatHistory,
        activeDivision: state.activeDivision,
        selectedCategory: state.selectedCategory,
        selectedSubcategory: state.selectedSubcategory,
        userRole: state.userRole,
        userName: state.userName,
      }),
    }
  )
);
