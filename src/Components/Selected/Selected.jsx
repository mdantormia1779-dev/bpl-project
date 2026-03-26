import React from 'react';
import { MdDelete } from "react-icons/md";
import Sample from '../../assets/Rectangle 2.png';


const Selected = ({ selectPlayer, setSelectPlayer ,setToggleButton}) => {
    const MainPlayer = selectPlayer.length;
    const handleDelete = (id) => {
        const Filter = selectPlayer.filter((player) => player.id != id);
        setSelectPlayer(Filter)
    }
    return (
        <div>
            {
                MainPlayer === 0 ? (<div className="flex flex-col items-center justify-center mt-10 p-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <h1 className="text-2xl font-semibold text-gray-700 mb-2">
                        No Player Selected
                    </h1>
                    <p className="text-gray-500 mb-4">
                        You haven't selected any players yet.
                    </p>
                    <button onClick={()=>setToggleButton("Available")} className="btn bg-[#E7FE29] text-black font-semibold px-6">
                        Choose Players
                    </button>
                </div>
                ) : <div>
                    {
                        selectPlayer.map(player => {
                            return (<div className='container mx-auto mt-6' key={player.id}>
                                <div className='flex justify-between border-gray-300 border-2 p-6 rounded-lg items-center mb-6'>
                                    <div className='flex gap-6'>
                                        <img src={player.image} className='w-20 h-20' alt="" />
                                        <div>
                                            <h1 className='text-[#131313] font-bold text-2xl'>{player.title}</h1>
                                            <p className='text-gray-400 mt-3'>{player.position}</p>
                                        </div>
                                    </div>
                                    <div className='text-3xl'>
                                        <MdDelete onClick={() => handleDelete(player.id)} />
                                    </div>
                                </div>
                            </div>)
                        })
                    }
                </div>
            }
        </div>
    );
};

export default Selected;