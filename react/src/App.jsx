import { useEffect, useRef, useReducer } from 'react';
import SearchBar from './components/searchbar';
import ArticleList from './components/ArticleList';

const initialState = {
  data: [],
  isLoading: false,
  isError: false,
  searchTerm: 'react',
};

function storiesReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, isLoading: true, isError: false };
    case 'FETCH_SUCCESS':
      return { ...state, isLoading: false, data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, isLoading: false, isError: true };
    case 'REMOVE_ITEM':
      return {
        ...state,
        data: state.data.filter(item => item.objectID !== action.payload),
      };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    default:
      throw new Error();
  }
}

function App() {
  const inputRef = useRef();
  const [state, dispatch] = useReducer(storiesReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: 'FETCH_INIT' });

      try {
        const result = await fetch(
          `https://hn.algolia.com/api/v1/search?query=${state.searchTerm}`
        );
        const data = await result.json();

        dispatch({
          type: 'FETCH_SUCCESS',
          payload: data.hits,
        });
      } catch {
        dispatch({ type: 'FETCH_FAILURE' });
      }
    };

    fetchData();
  }, [state.searchTerm]);

  return (
    <div>
      <h1>My Articles</h1>

      <SearchBar
        searchTerm={state.searchTerm}
        onSearch={(value) =>
          dispatch({ type: 'SET_SEARCH_TERM', payload: value })
        }
        inputRef={inputRef}
      />

      {state.isError && <p>Something went wrong...</p>}

      {state.isLoading ? (
        <p>Loading...</p>
      ) : (
        <ArticleList
          list={state.data}
          onRemoveItem={(id) =>
            dispatch({ type: 'REMOVE_ITEM', payload: id })
          }
        />
      )}
    </div>
  );
}

export default App;