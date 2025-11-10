import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);

  const handleClick = async () => {
    try {
      setLoading(true);
      const data = await fetch("https://dummyjson.com/quotes");
      const json = await data.json();
      const quotesArray = json.quotes;
      const randomIndex = Math.floor(Math.random() * quotesArray.length);
      console.log(randomIndex);
      const randomQuote = quotesArray[randomIndex];
      console.log(randomQuote);
      setQuote(randomQuote.quote);
      setAuthor(randomQuote.author);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleClick();
  }, []);

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {" "}
          <p>{quote}</p>
          <p>-{author}</p>
        </div>
      )}

      <button onClick={handleClick}>Next Quote</button>
    </div>
  );
}

export default App;
