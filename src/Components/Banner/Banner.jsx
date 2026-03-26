import React from 'react';
import BannerImage from '../../assets/bg-shadow.png'
import BatImage from '../../assets/banner-main.png';

const Banner = () => {
    return (
        <div className='bg-cover bg-center container mx-auto bg-[#131313] mb-20' style={{backgroundImage:`url(${BannerImage})`}}>
            <div className='py-16 px-44 flex flex-col items-center justify-center'>
                <img src={BatImage} alt="" />
                <h1 className='mt-6 text-white font-bold text-4xl mb-4'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className='mb-6 text-gray-400'>Beyond Boundaries Beyond Limits</p>
                <div className='border-[#E7FE29] border-2 w-fit p-2 rounded-md'>
                    <button className="btn btn-warning bg-[#E7FE29] rounded-lg">Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;