import { useDispatch, useSelector } from 'react-redux';
import { counterActions } from "../store/Slices/counterSlice";
import classes from './Counter.module.css';

const Counter = () => {
  const dispatch = useDispatch()
  const counter = useSelector(state => state.counter.counter)
  const showCounter = useSelector(state => state.counter.showCounter)


  const incrementHandler = () => {
    // dispatch({ type: "increment" })
    dispatch(counterActions.increment())
  };
  const decrementHandler = () => {
    // dispatch({ type: "decrement" })
    dispatch(counterActions.decrement())
  };
  const incrementBy5Handler = () => {
    // dispatch({ type: "increase", amount: 5 })
    dispatch(counterActions.increase(5))
  };
  const toggleCounterHandler = () => {
    // dispatch({ type: "toggle" })
    dispatch(counterActions.toggle())
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={incrementBy5Handler}>Increment By 5</button>
        <button onClick={decrementHandler}>decrement</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter

// class Counter extends Component {
//   incrementHandler() {
//     this.props.increment()
//     // dispatch({ type: "increment" })
//   };
//   decrementHandler() {
//     this.props.decrement()
//     // dispatch({ type: "decrement" })

//   };
//   toggleCounterHandler() { };
//   render() {
//     return (
//       <main className={classes.counter}>
//         <h1>Redux Counter</h1>
//         <div className={classes.value}>{this.props.counter}</div>
//         <div>
//           <button onClick={this.incrementHandler.bind(this)}>Increment</button>
//           <button onClick={this.decrementHandler.bind(this)}>decrement</button>
//         </div>
//         <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
//       </main>
//     );
//   }
// }

// const mapStateToProps = (state) => {
//   return {
//     counter: state.counter
//   }
// }
// const mapDispatchToProps = (dispatch) => {
//   return {
//     increment: () => dispatch({ type: "increment" }),
//     decrement: () => dispatch({ type: "decrement" })
//   }
// }

// export default connect(mapStateToProps, mapDispatchToProps)(Counter);
