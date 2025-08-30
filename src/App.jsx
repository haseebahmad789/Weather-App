import axios from 'axios';
import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci";
import WeatherContent from './Components/WeatherContent';


const App = () => {

  const [Location, setLocation] = useState('')
  const [Loading, setLoading] = useState(false)
  const [WeatherData, setWeatherData] = useState(null)
  const [Error, setError] = useState('')

  const API_Key = `efdcf64b8fd895ec169c08cc0df5cd63`;

  
  const getData = async() => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${Location}&units=metric&appid=${API_Key}`)
      setWeatherData(response.data)
    } catch (error) {
      if(error.response && error.response.status === 404){
        setError("Location not found. Please try again.")
      }
      else {
        setError("Something went wrong. Try again later")
      }
      setWeatherData(null)
    }
    setLoading(false)
  }
  const imageUrl = WeatherData
  ? `https://openweathermap.org/img/wn/${WeatherData.weather[0].icon}@4x.png`
  : '';

  return (
    <div className='w-full min-h-screen bg-[#0f0f0f] text-[#F1F1F1] flex items-center justify-center'>
      <div className="container w-120 min-h-40 rounded-xl px-10 py-8 bg-zinc-800/60 backdrop-blur-lg">
      <div className="search flex items-center justify-between gap-3">
        <input
        value={Location}
        onChange={(e) => {setLocation(e.target.value)}} 
        className='w-full rounded-lg px-5 py-3 text-2xl font-[SemiBold] border border-zinc-600 outline-none' type="text" placeholder='Enter Location' />
        <button onClick={getData} className='p-4 text-xl rounded-full bg-yellow-700 duration-300 hover:bg-yellow-800 cursor-pointer'><CiSearch/></button>
      </div>

      {Error && 
      <div className="mt-5 text-center text-lg text-red-600">
        {Error}
      </div>
      }


      {Loading ? 
      <div className="loader"></div> :
      WeatherData &&
       <WeatherContent 
       imageURL = {imageUrl}
       temp={Math.round(WeatherData.main.temp)} 
       text = {WeatherData.weather[0].main}
       humidity = {WeatherData.main.humidity}
       windSpeed = {WeatherData.wind.speed}
       />}
      </div>
    </div>
  )
}

export default App