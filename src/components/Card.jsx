import { useLocation } from "react-router-dom";

export default function Card() {
  const { state } = useLocation(); // person data

  return (
    <div>
      <h1>{state.name}</h1>
      <p>{state.email}</p>
      <p>{state.phone}</p>
    </div>
  );
}
