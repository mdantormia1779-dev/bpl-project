import React, { use } from 'react';
import Card from './Card';

const MainCard = ({playerPromise,setCoin,coin,setSelectPlayer,selectPlayer}) => {
    const data = use(playerPromise)
    return (
        <div>
            <div className='grid grid-cols-3 gap-6 space-y-6 mt-6 mb-6 container mx-auto'>
                {
                    data.map(player => (
                        <Card key={player.id} player={player} setCoin={setCoin} coin={coin} setSelectPlayer={setSelectPlayer} selectPlayer={selectPlayer}/>
                    ))
                }
            </div>
        </div>
    );  
};

export default MainCard;