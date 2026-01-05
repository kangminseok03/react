import logo from './logo.svg';
import './App.css';
import StateTest01 from './StateTest01';
import Ex01con from './containers/Ex01con';
import Quiz01con from './containers/Quiz01con';
import Quiz02con from './containers/Quiz02con';

function App() {
  return (<>
    실행 되나????
    <Quiz02con />
    <hr />
    <Quiz01con />
    <hr />
    <Ex01con />
    <hr />
    <StateTest01 />
  </>);
}

export default App;
