function ArticleItem({ item, onRemoveItem }) {
  return (
    <li>
      <span>{item.title || "No title"}</span>
      <button onClick={() => onRemoveItem(item.objectID)}>
        Dismiss
      </button>
    </li>
  );
}

export default ArticleItem;