function CalcButton({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      style={{
        padding: "15px",
        margin: "5px",
        fontSize: "18px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        cursor: "pointer",
        minWidth: "60px",
      }}
    >
      {label}
    </button>
  );
}

export default CalcButton;
