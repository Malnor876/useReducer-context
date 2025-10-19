import { useContext, useEffect, useState } from "react";
import { CacheContext } from "./CacheContext";
import { TodosService } from "./todos.service";

export const useQuery = (url: string) => {
  const [data, setData] = useState();
  const [pending, setPending] = useState(false);
  const [fulfilled, setFulfilled] = useState(false);
  const {
    setPending: setCachePending,
    setFulfilled: setCacheFulfilled,
    getRequestCache,
  } = useContext(CacheContext);

  //   const getData = () => {
  //     const cache = getRequestCache(url);
  //     console.log("cache", cache);
  //     if (!cache) {
  //       setCachePending(url);
  //       setPending(true);
  //     }
  //   };
  //   getData();

  //   useEffect(() => {}, []);
  useEffect(() => {
    const cache = getRequestCache(url);
    console.log("cache", cache);
    if (!cache) {
      setPending(true);
      console.log("preDispatch setCachePending");
      setCachePending(url);
      TodosService.get(url).then((data) => {
        setCacheFulfilled({
          url,
          data,
        });
        setFulfilled(true);
      });
    } else {
      if (cache.pending) {
        setPending(true);
      } else {
        setData(cache.data);
        setFulfilled(true);
      }
    }
  }, [
    pending,
    fulfilled,
    getRequestCache,
    url,
    setCachePending,
    setCacheFulfilled,
  ]);

  return { data, pending };
};
