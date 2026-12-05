import React from 'react';

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="mt-4 text-center">
        <h3>Counter</h3>
        <h1>{this.state.count}</h1>
        <button className="btn btn-success me-2" onClick={this.increment}>+</button>
        <button className="btn btn-warning me-2" onClick={this.decrement}>-</button>
        <button className="btn btn-danger" onClick={this.reset}>Reset</button>
      </div>
    );
  }
}

export default Counter;
