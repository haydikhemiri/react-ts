import React from 'react'

interface GreatingProps{
    name:string;
    year:number;
}

const Greating: React.FC<GreatingProps> = ({ name , year}) => {
  return (
    <div className="text-center bg-sky-200 py-10 text-slate-900">
      <h1 className="text-3xl ">Hello {name}!</h1>
      <p>It's {year}</p>
    </div>
  );
};

export default Greating