import {React,useState} from 'react';
import Header from './Header';
function Counter() {
    const [count, setCount] = useState(0);
    return (
        <>
        <Header />
        <br />
        <br />
        <div className="max-w-6xl mx-auto p-6">
            <p>Current Count: {count}</p>
          <div className="flex justify-center space-x-4">
            
            <button className="bg-blue-500 text-white px-4 py-2 rounded"onClick={() => setCount(count + 1)}>Increment</button>
            <button  className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
        </div>
        </>
    )
}

export default Counter;