const COLORS = ["#f59e0b", "#fde68a", "#f4f4f5", "#74b496", "#6c7e9c", "#e0707c"];

export function throwConfetti(parent) {
  // Respect visitors who asked their system for less motion
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("i");
    piece.style.cssText = `position:absolute;z-index:30;top:-16px;left:${Math.random() * 100}%;width:8px;height:12px;pointer-events:none;background:${COLORS[i % COLORS.length]}`;
    parent.append(piece);
    const fall = piece.animate(
      [
        { transform: "translate(0,0) rotate(0)" },
        { transform: `translate(${Math.random() * 120 - 60}px,${parent.clientHeight + 32}px) rotate(${Math.random() * 900}deg)` },
      ],
      { duration: 2200 + Math.random() * 2000, delay: Math.random() * 900, fill: "backwards" },
    );
    fall.onfinish = () => piece.remove();
  }
}
