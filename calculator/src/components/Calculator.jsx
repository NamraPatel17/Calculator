import { useState } from "react";
import CalcButton from "./CalcButton";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div
      style={{
        width: "260px",
        margin: "50px 50px 50px 50px",
        padding: "20px",
        border: "2px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h2>🧮 Calculator</h2>
      <input
        type="text"
        value={input}
        readOnly
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          fontSize: "20px",
          textAlign: "right",
        }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
        {buttons.map((btn, index) => (
          <CalcButton key={index} label={btn} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
}

export default Calculator;
