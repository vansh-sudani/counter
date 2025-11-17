import React, { useState } from "react";

function CounterApp() {
  const [inputValue, setInputValue] = useState("");
  const [count, setCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(inputValue);
    if (!isNaN(num)) setCount(num);
    setInputValue("");
  };

  return (
    <div className="main">
      <h1 className="heading">Counter App</h1>

      <div className="container">
        {/* Input Section */}
        <div className="card">
          <h2>Enter a Value</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="number"
              placeholder="Enter number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="btn submit">
              Submit
            </button>
          </form>
        </div>

        {/* Output Section */}
        <div className="card">
          <h2>
            <u>Output</u>
          </h2>
          <h3>Value: {count}</h3>
          <div className="btn-group">
            <button className="btn inc" onClick={() => setCount(count + 1)}>
              Increment +
            </button>
            <button className="btn dec" onClick={() => setCount(count - 1)}>
              Decrement −
            </button>
            <button className="btn reset" onClick={() => setCount(0)}>
              Reset ↻
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CounterApp;
