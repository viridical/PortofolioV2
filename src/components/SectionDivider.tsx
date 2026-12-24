
type SectionDividerProps = {
  title: string;
};

export default function SectionDivider({
  title,
}: SectionDividerProps) {
  return (
    <div className="section-divider">
      <span className="section-divider-line" />
      <h2>{title}</h2>
      <span className="section-divider-line" />
    </div>
  );
}
