export const initialStore = () => {
  return {
    message: null,
    token: sessionStorage.getItem("token") || null,
    todos: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'set_hello':
      return { ...store, message: action.payload };

    case 'set_token':
      return { ...store, token: action.payload };

    case 'logout':
      sessionStorage.removeItem("token");
      return { ...store, token: null };

    default:
      return store;
  }
}