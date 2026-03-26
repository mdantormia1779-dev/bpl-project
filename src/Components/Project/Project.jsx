import React, { use, useState } from 'react';
import MainCard from '../Cards/MainCard';
import Selected from '../Selected/Selected';


const Project = ({ playerPromise,setCoin,coin }) => {
    const [toggleButton, setToggleButton] = useState("Available");
    const [selectPlayer,setSelectPlayer]=useState([]);
    const Length=use(playerPromise);
    return (
        <div className='container mx-auto mb-8'>
            <div className='flex justify-between'>
                {toggleButton === "Available" ? <h1 className='font-bold text-3xl text-[#131313]'>Available Players</h1> : <h1 className='font-bold text-3xl text-[#131313]'>Selected Player ({Length.length}/{selectPlayer.length})</h1>}
                <div>
                    <button onClick={() => setToggleButton("Available")} className={`btn ${toggleButton === "Available" ? "bg-[#E7FE29]" : "bg-gray-50"} rounded-r-none border-r-0`}>Available</button>
                    <button onClick={() => setToggleButton("Selected")} className={`btn rounded-bl-none rounded-l-none ${toggleButton === "Selected" ? "bg-[#E7FE29]" : "bg-gray-50"}`}>Selected<span>{selectPlayer.length}</span></button>
                </div>
            </div>
            {
                toggleButton ==="Available" ? <MainCard playerPromise={playerPromise} setCoin={setCoin} coin={coin} setSelectPlayer={setSelectPlayer} selectPlayer={selectPlayer}/> : <Selected selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer} setToggleButton={setToggleButton}/>
            }
        </div>
    );
};

export default Project;