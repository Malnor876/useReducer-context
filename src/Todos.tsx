import { useQuery } from "./useQuery";

export const Todos = () => {
  const { data } = useQuery("todos");
  return (
    <>
      <p>ComponentConsumer</p>
    </>
  );
};
