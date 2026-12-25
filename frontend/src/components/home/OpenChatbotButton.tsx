"use client";

import * as React from "react";

interface OpenChatbotButtonProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Triggers opening the floating GuestAiChatbot widget via a custom window event.
 */
export function OpenChatbotButton({ children, className }: OpenChatbotButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("nyaya:open-guest-chat"));
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
