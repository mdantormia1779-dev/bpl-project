import React from 'react';
import Navimage from '../../assets/logo.png';
import CoinImage from '../../assets/DoubleDollar.png';

const Navbar = ({coin}) => {
    return (
        <div className='bg-[#FEFEFE] pt-6 pb-6'>
            <div className="navbar container mx-auto">
                <div className="flex-1">
                    <a><img src={Navimage} className='w-18 h-18' alt="" /></a>
                </div>
                <div className='mr-12'>
                    <ul className='flex text-[#131313] gap-12'>
                        <li>Home</li>
                        <li>Fixture</li>
                        <li>Teams</li>
                        <li>Schedules</li>
                    </ul>
                </div>
                <div className="flex-none text-black">
                    <button className='btn btn-outline'><span>{coin}</span><span>Coins</span><img src={CoinImage} alt="" /></button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;