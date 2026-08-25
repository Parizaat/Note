import React, { useState } from "react";

const App = () => {
  const [titel, x] = useState("");
  const [detail, y] = useState("");

  const [task, setfirst] = useState([]);

  const submithandel = (e) => {
    e.preventDefault();

    const copytext = [...task];
    copytext.push({ titel, detail });

    setfirst(copytext);


    x("");
    y("");
  };

  const dlt =(idx)=>{
    const copytext =[...task]
    copytext.splice(idx,1)
    setfirst(copytext)
  }

  return (
    <div>
      <div>
        
      </div>
      <div className="h-screen w-full flex justify-between ">
      <form
        onSubmit={(e) => {
          submithandel(e);
        }}
        className="flex flex-col w-1/2 ml-20 mt-20 "
      >
        <h1 className="text-4xl font-bold text-black ">Add Note</h1>
        <input
          type="text"
          placeholder="Enter Note Heading"
          className="border-2 h-10 w-2/3 mt-2"
          value={titel}
          onChange={(e) => x(e.target.value)}
        />
        <textarea
          placeholder="Enter Details Here"
          className="border-2 h-30 w-2/3 mt-5"
          value={detail}
          onChange={(e) => y(e.target.value)}
        ></textarea>
        <button className="bg-black h-10 w-2/3 mt-5 text-white font-bold hover:bg-mist-900 active:scale-95 cursor-pointer">
          Add Note
        </button>
      </form>
      <div className="h-full w-1/2 border-l-2">
        <h1 className="text-4xl font-bold mt-20 ml-10">Recent Notes</h1>
        <div className="mt-5 ml-10  h-[calc(100vh-180px)] flex flex-wrap  overflow-y-auto gap-4">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="h-40 w-40 bg-cover bg-[url('https://cdn.pixabay.com/photo/2017/03/18/17/46/notepad-2154581_640.png')] relative"
              >
                <h3 className="text-xl text-black font-bold pt-8 px-4 wrap-break-word">
                  {elem.titel}
                </h3>
                 <h3 className="text-sm text-gray-700 px-4 wrap-break-word">
                  {elem.detail}
                </h3>

                <button className="bg-red-700 text-white font-bold px-3 rounded absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer active:scale-95" onClick={()=>{
                  dlt(idx)
                }}>Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default App;
