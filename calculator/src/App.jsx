import { useState } from "react";
import "./index.css";

function App() {
  const [value, setValue] = useState("");

  const handleClick = (e) => {
    setValue(value + e.target.value);
  };

  const clear = () => {
    setValue("");
  };

  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <input
        type="text"
        value={value}
        readOnly
        className="display"
      />

      <div className="buttons">
        <button onClick={clear} className="clear">C</button>
        <button value="/" onClick={handleClick}>/</button>
        <button value="*" onClick={handleClick}>*</button>
        <button value="-" onClick={handleClick}>-</button>

        <button value="7" onClick={handleClick}>7</button>
        <button value="8" onClick={handleClick}>8</button>
        <button value="9" onClick={handleClick}>9</button>
        <button value="+" onClick={handleClick}>+</button>

        <button value="4" onClick={handleClick}>4</button>
        <button value="5" onClick={handleClick}>5</button>
        <button value="6" onClick={handleClick}>6</button>
        <button value="0" onClick={handleClick}>0</button>

        <button value="1" onClick={handleClick}>1</button>
        <button value="2" onClick={handleClick}>2</button>
        <button value="3" onClick={handleClick}>3</button>
        <button onClick={calculate} className="equal">=</button>
      </div>
    </div>
  );
}

export default App;
