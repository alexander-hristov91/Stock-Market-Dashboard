import { useContext } from "react";
import { AppContext } from "../../state/app.context";

export default function MyStocks() {
    const { user, userData, setAppState } = useContext(AppContext);

    

  return (
    <header>
      {userData && <p>A list to your portfolio, {userData.handle}</p>}
    </header>
  );
}
