import React, { createContext, useContext, useReducer, useEffect } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSpecs: Record<string, string>;
  checked: boolean;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; quantity: number; specs: Record<string, string> }
  | { type: "REMOVE_ITEM"; productId: string; specs: Record<string, string> }
  | { type: "UPDATE_QUANTITY"; productId: string; specs: Record<string, string>; quantity: number }
  | { type: "TOGGLE_CHECK"; productId: string; specs: Record<string, string> }
  | { type: "TOGGLE_ALL"; checked: boolean }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const key = `${action.product.id}-${JSON.stringify(action.specs)}`;
      const existingIndex = state.items.findIndex(
        (item) => `${item.product.id}-${JSON.stringify(item.selectedSpecs)}` === key
      );
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + action.quantity,
        };
        return { items: newItems };
      }
      return {
        items: [
          ...state.items,
          {
            product: action.product,
            quantity: action.quantity,
            selectedSpecs: action.specs,
            checked: true,
          },
        ],
      };
    }
    case "REMOVE_ITEM": {
      const key = `${action.productId}-${JSON.stringify(action.specs)}`;
      return { items: state.items.filter((item) => `${item.product.id}-${JSON.stringify(item.selectedSpecs)}` !== key) };
    }
    case "UPDATE_QUANTITY": {
      const key = `${action.productId}-${JSON.stringify(action.specs)}`;
      return {
        items: state.items.map((item) =>
          `${item.product.id}-${JSON.stringify(item.selectedSpecs)}` === key
            ? { ...item, quantity: Math.max(1, action.quantity) }
            : item
        ),
      };
    }
    case "TOGGLE_CHECK": {
      const key = `${action.productId}-${JSON.stringify(action.specs)}`;
      return {
        items: state.items.map((item) =>
          `${item.product.id}-${JSON.stringify(item.selectedSpecs)}` === key
            ? { ...item, checked: !item.checked }
            : item
        ),
      };
    }
    case "TOGGLE_ALL":
      return {
        items: state.items.map((item) => ({ ...item, checked: action.checked })),
      };
    case "CLEAR_CART":
      return { items: [] };
    case "LOAD_CART":
      return { items: action.items };
    default:
      return state;
  }
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number, specs: Record<string, string>) => void;
  removeItem: (productId: string, specs: Record<string, string>) => void;
  updateQuantity: (productId: string, specs: Record<string, string>, quantity: number) => void;
  toggleCheck: (productId: string, specs: Record<string, string>) => void;
  toggleAll: (checked: boolean) => void;
  clearCart: () => void;
  totalChecked: number;
  totalPrice: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "taobao_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const items = JSON.parse(saved) as CartItem[];
        dispatch({ type: "LOAD_CART", items });
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // ignore
    }
  }, [state.items]);

  const addItem = (product: Product, quantity: number, specs: Record<string, string>) => {
    dispatch({ type: "ADD_ITEM", product, quantity, specs });
  };

  const removeItem = (productId: string, specs: Record<string, string>) => {
    dispatch({ type: "REMOVE_ITEM", productId, specs });
  };

  const updateQuantity = (productId: string, specs: Record<string, string>, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId, specs, quantity });
  };

  const toggleCheck = (productId: string, specs: Record<string, string>) => {
    dispatch({ type: "TOGGLE_CHECK", productId, specs });
  };

  const toggleAll = (checked: boolean) => {
    dispatch({ type: "TOGGLE_ALL", checked });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const checkedItems = state.items.filter((i) => i.checked);
  const totalChecked = checkedItems.length;
  const totalPrice = checkedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const totalItems = state.items.length;

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        updateQuantity,
        toggleCheck,
        toggleAll,
        clearCart,
        totalChecked,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
