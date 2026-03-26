import React from 'react';
import ImageCricket from '../../assets/logo-footer.png'

const Footer = () => {
    return (
        <div className='bg-[#040D11] p-8'>
            <div className='p-6 container mx-auto bg-gray-100 flex justify-center items-center rounded-lg mb-6'>
                <div className='p-20'>
                    <h1 className='text-[#131313] font-bold text-3xl mb-4'>Subscribe to our Newsletter</h1>
                    <p className='text-gray-400'>Get the latest updates and news right in your inbox!</p>
                    <div>
                        <input type="text" placeholder='Enter your email' className='bg-white p-4 border-2 border-gray-400 rounded-lg mt-6'/>
                        <button className="pt-4.5 pb-4.5 pl-7.5 pr-7.5 font-bold ml-4 rounded-lg bg-amber-600 border-none text-[#131313] border-2">Subscribe</button>
                    </div>
                </div>
            </div>
            <div className='mt-6'>
                <div className='flex justify-center items-center'><img src={ImageCricket} alt="" /></div>
                <div className='flex justify-between mt-16 container mx-auto'>
                    <div>
                        <h1 className='text-white font-semibold'>About Us</h1>
                        <ul className='text-gray-500 mt-4 space-y-1.5'>
                            <li>We are a passionate team </li>
                            <li>dedicated to providing the best </li>
                            <li>services to our customers.</li>
                        </ul>
                    </div>
                    <div>
                        <h1 className='text-white font-semibold'>Quick Links</h1>
                        <ul className='text-gray-500 mt-4 space-y-1.5 list-disc'>
                            <li>Home</li>
                            <li>Services</li>
                            <li>About</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <h1 className='text-white font-semibold'>Subscribe</h1>
                        <p className='mt-4 text-gray-400 mb-4'>Subscribe to our newsletter for the <br /> latest updates.</p>
                        <div>
                        <input type="text" placeholder='Enter your email' className='bg-white p-4 border-2 border-gray-400 rounded-lg mt-6'/>
                        <button className="pt-4.5 pb-4.5 pl-7.5 pr-7.5 font-bold ml-4 rounded-lg bg-amber-600 border-none text-[#131313] border-2">Subscribe</button>
                    </div>
                    </div>
                </div>
            </div>
            <hr className='bg-white mt-4'/>
            <div className='mt-8 mb-8'>
                <p className='text-center text-gray-400'>@2024 Your Company All Rights Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;