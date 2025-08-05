import ListGroup from "./components/ListGroup";
import NewThing from "./components/NewThing";
import styles from "./components/App.module.css";
import Alert from "./components/Alert";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  // const handleAlertText = (text: string) => {

  // };

  return (
    <div className={styles.container}>
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      ></ListGroup>
      <div>
        <Alert>"Hello world"</Alert>
      </div>
      <NewThing></NewThing>
    </div>
  );
}

export default App;
