import { useReducer, React } from "react";
import { CacheContext } from "./CacheContext";
const reducer = (state, action) => {
  console.log("dispatch", action);
  switch (action.type) {
    case "fulfilled":
      return {
        ...state,
        [action.url]: {
          status: action.type,
          data: action.payload,
        },
      };
    case "pending":
      return {
        ...state,
        [action.url]: {
          status: action.type,
        },
      };
    default:
      return {};
  }
};

export const CacheProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {});
  const setPending = (url) => {
    dispatch({
      type: "pending",
      url,
    });
  };
  const setFulfilled = (url: stirng, payload: any) => {
    dispatch({
      type: "fulfilled",
      url,
      payload,
    });
  };
  const getRequestCache = (url: string) => {
    return state[url];
  };
  return (
    <CacheContext value={{ setPending, setFulfilled, getRequestCache }}>
      {children}
    </CacheContext>
  );
};
