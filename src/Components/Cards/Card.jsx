import React, { useState } from 'react';
import CardImage from '../../assets/Rectangle 2.png';
import UserIcon from '../../assets/user 1.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFlag } from '@fortawesome/free-regular-svg-icons'
import { toast } from 'react-toastify';

const Card = ({player,setCoin,coin,setSelectPlayer,selectPlayer}) => {
    const [selected,setSelected]=useState(false);
    const selectedButton=()=>{
        let newPrice=coin-player.price;
        if(newPrice >=0){
            setCoin(coin - player.price);
        }
        else{
            toast("not enough coin");
            return;
        }
        setSelected(true);
        setSelectPlayer([...selectPlayer,player]);
    }
    return (
        <div>
            <div className='border-gray-300 bg-white border-2 rounded-lg'>
                <div className='p-6'>
                    <img src={player.image} className='w-full h-60 rounded-lg' alt="" />
                    <div className='flex mt-6 mb-6 items-center gap-4'>
                        <div className='text-black'>
                            <img src={UserIcon} alt="" />
                        </div>
                        <h1 className='text-xl font-semibold text-[#131313]'>{player.title}</h1>
                    </div>
                    <div className='flex items-center justify-between mb-4'>
                        <div className='flex gap-3'>
                            <div>
                                <FontAwesomeIcon icon={faFlag} />
                            </div>
                            <p>{player.country}</p>
                        </div>
                        <button className="btn bg-gray-300">{player.position}</button>
                    </div>
                    <hr className='bg-gray-400 mb-4'/>
                    <div>
                        <h1 className='font-bold text-[#131313] text-sm'>Rating</h1>
                        <div className='flex justify-between mt-4'>
                            <h1 className='text-sm font-bold text-[#131313]'>{player.batting}</h1>
                            <p className='text-sm text-gray-400'>{player.bpl_team}</p>
                        </div>
                    </div>
                    <div>
                        <div className='flex justify-between mt-4'>
                            <h1 className='text-sm font-bold text-[#131313]'>Price: $ <span> {player.price}</span></h1>
                            <button onClick={selectedButton} className="btn" disabled={selected}> {selected === true ? "Selected" : "Choose Player"}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;