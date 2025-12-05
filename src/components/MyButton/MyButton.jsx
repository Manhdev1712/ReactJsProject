// MyButton.js
export default function MyButton({ label, onClick, prefix, suffix }) {
  return (
    <button
      onClick={onClick}
    >
      {prefix && <span>{prefix}</span>}
      <span>{label}</span>
      {suffix && <span>{suffix}</span>}
    </button>
  );
}
