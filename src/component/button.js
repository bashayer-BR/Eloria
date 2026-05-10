import React from "react";
import '../styles/buttons.css'

const Button = ({ text, onClick, type = "button", className = "" }) => {
  return (
    <button
      type={type}
      className={`btn ${className}`} // يمكن إضافة كلاس إضافية
      onClick={onClick}             // التعامل مع حدث الضغط
    >
      {text}                        {/* النص اللي يتم تمريره */}
    </button>
  );
};

export default Button;