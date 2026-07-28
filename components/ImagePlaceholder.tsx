export default function ImagePlaceholder({
  label,
  style,
}: {
  label: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 16,
        background: "oklch(25% 0.03 250)",
        border: "1px dashed oklch(98% 0.005 90 / 0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 16,
        fontSize: 13,
        color: "oklch(98% 0.005 90 / 0.5)",
        ...style,
      }}
    >
      {label}
    </div>
  );
}
