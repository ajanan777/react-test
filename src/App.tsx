import ListGroup from "./components/ListGroup";
import NewThing from "./components/NewThing";
import styles from "./components/App.module.css";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  return (
    <div className={styles.container}>
      <ListGroup items={items} heading="Cities"></ListGroup>
      <NewThing></NewThing>
    </div>
  );
}

export default App;
