import React,{Component} from 'react';
import ReactDOM from 'react-dom/client';

class App extends Component{
  // eslint-disable-next-line no-useless-constructor
  constructor(){
    super();
  }
  render(){
    return(
      <>
        <h1>This is my new app</h1>
      </>
    )
  }
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

