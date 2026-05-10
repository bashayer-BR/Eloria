import React from "react";
import '../styles/buttons.css'

const Mytitle = ({ text}) => {

  return (
    <h2 style={{ color:"var(--text-first-color)", textAlign:"center" }}>{text}</h2>
  );
};

export default Mytitle;