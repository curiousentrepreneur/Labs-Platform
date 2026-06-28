type Item = {
  id: string;
  type: string;
  title: string;
  time: string;
  content: string;
  featured?: boolean;
};

export function VaultCard({
  item,
  selected,
  onSelect
}: {
  item: Item;
  selected: boolean;
  onSelect: () => void;
}) {
  const isCode = item.type === "CODE";

  return (
    <article
      onClick={onSelect}
      className={[
        "entry",
        item.featured ? "large" : "",
        isCode ? "code" : "",
        selected ? "selected" : ""
      ].join(" ")}
    >
      <div className="index">{item.id}</div>
      <div className="paper">
        <div className="meta"><span>{item.type}</span><em>{item.time}</em></div>
        <h3>{item.title}</h3>
        {isCode ? <pre>{item.content}</pre> : <p>{item.content}</p>}
      </div>
      <div className="actions">
        <button>Copy</button>
        <button>Pin</button>
        <button>Star</button>
      </div>
    </article>
  );
}
