import { Suspense, useMemo, useState } from 'react';
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar';
import Project from './Components/Project/Project';
import { ToastContainer } from 'react-toastify';
import Footer from './Components/Footer/Footer';


const loadData = async () => {
  const res = await fetch("/data.json")
  return res.json();
}

function App() {
  const [coin, setCoin] = useState(500000);
  const playerPromise = useMemo(() => loadData(), [])
  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <Suspense fallback={<div className='flex justify-center items-center min-h-screen'><span className="loading loading-spinner loading-xs"></span>
        <span className="loading loading-spinner loading-sm"></span>
        <span className="loading loading-spinner loading-md"></span>
        <span className="loading loading-spinner loading-lg"></span>
        <span className="loading loading-spinner loading-xl"></span></div>}>
        <Project playerPromise={playerPromise} setCoin={setCoin} coin={coin} />
      </Suspense>
      <ToastContainer />
      <Footer />
    </>
  )
}

export default App
