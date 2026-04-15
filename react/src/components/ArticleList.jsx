import ArticleItem from './ArticleItem';

function ArticleList({ list, onRemoveItem }) {
  return (
    <ul>
      {list.map((item) => (
        <ArticleItem
          key={item.objectID}
          item={item}
          onRemoveItem={onRemoveItem}
        />
      ))}
    </ul>
  );
}

export default ArticleList;