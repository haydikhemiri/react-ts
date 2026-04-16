import React, { Component } from "react";

interface CounterState{
    count:number
}

class Counter extends Component<{}, CounterState> {
  state = {
    count: 0,
  };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  decrement = () => {
    this.setState({ count: this.state.count && this.state.count -1});
  };
  reset=() =>{
    this.setState({count :0})
  }
  render(): React.ReactNode {
    return (
      <div className="border my-10 w-5/6 mx-auto  py-10  px-16 rounded-2xl border-slate-500 shadow-2xl text-center">
        <p className="text-5xl py-2 ">Count: {this.state.count}</p>
        <div className="flex gap-4 justify-center py-4">
          <button
            className="border px-4  py-2 rounded border-green-400"
            onClick={this.increment}
          >
            Increment
          </button>
          <button
            className="border px-4  py-2 rounded border-red-400"
            onClick={this.decrement}
          >
            Decrement
          </button>
        </div>
        <button onClick={this.reset} className="border px-2  py-2 rounded border-slate-400">
          reset
        </button>
      </div>
    );
  }
}
export default Counter;
