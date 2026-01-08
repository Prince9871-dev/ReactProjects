import { useState,useCallback,useRef } from 'react';
//useRef: lets you “point” to an actual DOM element, like an input box, to do things like .select() or .focus()
function App() {
  //useState is like a variable that React watches:
  const [length, setLength] = useState(8);
  const [numAllowed,setNumAllowed] = useState(false);
  const [charAllowed,setCharAllowed] = useState(false);
  const [pass,setPass] = useState("")
//Points to the input field so we can select its text and apply class changes dynamically (like highlight).
  const passwordRef = useRef(null);

  //Lets your component keep the same function in memory so it doesn’t get recreated every time your component re-renders.
  //“Only create this function again if the things inside [ ... ] change.”
  const passwordGen = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-={}[]|:;<>,.?/~";
    //Math.random() → suppose returns 0.432 0.432 * 62 = 26.784 Math.floor(26.784) = 26
    for(let i=0; i<length; i++){
        let index = Math.floor(Math.random() * str.length);
        // str.charAt(26) →
        // str[0] = 'A'
        // str[25] = 'Z'
        // str[26] = 'a'
        let char = str.charAt(index);
        //takes input 
        pass += char;
    }
    //State is updated → pass becomes as per we taken out and shown on screen.
    setPass(pass);
}, [length, numAllowed, charAllowed]);
//Use the ref inside copyToClipboard
  const copyToClipboard = useCallback(() => {
  if (passwordRef.current) {
    passwordRef.current.select();  // select text
    passwordRef.current.setSelectionRange(0, 999); // mobile support
    window.navigator.clipboard.writeText(pass);  //clipboard.writeText copies text

    // Optional: add a small class to flash background (explained below)
    passwordRef.current.classList.add('bg-yellow-200');
    setTimeout(() => {
      passwordRef.current.classList.remove('bg-yellow-200');
    }, 200); // highlight lasts 200ms
  }
}, [pass]);



  return (
    <div className="w-full h-screen flex justify-center items-center bg-black">
  <div className="max-w-md w-full text-center py-4 px-4  bg-gray-700 text-gray-500 rounded-lg">
  <h1 className='text-white font-mono text-center my-3'>GENERATE PASS</h1>

  <div className='flex shadow-md rounded-lg overflow-hidden mb-4'>
    <input
  type="text"
  value={pass}
  ref={passwordRef} //After the DOM renders, passwordRef.current becomes a reference to that <input> DOM element.
  className='bg-white outline-none w-full py-1 px-3 transition-colors duration-300'
  placeholder='PASSWORD'
  readOnly
/>

    <button
  onClick={copyToClipboard}
  className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-1'
>
  Copy
</button>

  </div>

  <div className='flex items-center gap-x-2 bg-gray-800 p-3 rounded-md shadow-inner shadow-gray-400'>
    <input
      type="range"
      min={6}
      max={100}
      value={length}
      className='cursor-pointer accent-orange-500 w-full
                focus:shadow-[0_0_10px_#f97316] active:shadow-[0_0_10px_#f97316]
                transition-shadow duration-300'
      onChange={(e) => setLength(Number(e.target.value))}
    />
    <span className='text-orange-400 font-semibold'>
      Length: {length}
    </span>
  </div>

  <div className="flex justify-between gap-x-4 mt-4">
    <div className="flex items-center gap-x-2 bg-gray-800 p-2 rounded-md shadow-inner shadow-gray-400">
      <input
        type="checkbox"
        checked={numAllowed}
        id="numberInput"
        onChange={() => setNumAllowed(prev => !prev)}
        className="accent-orange-500 cursor-pointer"
      />
      <label htmlFor="numberInput" className="text-orange-400 font-semibold">Numbers</label>
    </div>

    <div className="flex items-center gap-x-2 bg-gray-800 p-2 rounded-md shadow-inner shadow-gray-400">
      <input
        type="checkbox"
        checked={charAllowed}
        id="characterInput"
        onChange={() => setCharAllowed(prev => !prev)}
        className="accent-orange-500 cursor-pointer"
      />
      <label htmlFor="characterInput" className="text-orange-400 font-semibold">Characters</label>
    </div>
  </div>

  <button
    onClick={passwordGen}
    className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-md shadow-md transition"
  >
    Generate Password
  </button>
</div>


</div>



  );
}

export default App;
