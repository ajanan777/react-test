import { useState } from "react";

const NewThing = () => {
  const items = ["Dog", "cat", "chicken"];

  const [selected, setSelected] = useState(-1);

  return (
    <>
      <h1>New Group</h1>
      <ul className="list-group">
        {items.map((item_parameter, index_parameter) => (
          <li
            className={
              index_parameter === selected
                ? "list-group-item active"
                : "list-group-item"
            }
            key={index_parameter}
            onClick={() => setSelected(index_parameter)}
          >
            {item_parameter}
          </li>
        ))}
      </ul>
    </>
  );
};

export default NewThing;
