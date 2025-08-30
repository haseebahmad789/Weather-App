import React from 'react'
import { LuWaves } from "react-icons/lu";
import { TbWind } from "react-icons/tb";
const WeatherContent = ({imageURL, temp, text, humidity, windSpeed}) => {
  return (
    <>
        <div className="temp-content mt-10 flex flex-col items-center justify-center">
        <img className='w-60 h-50 object-cover' src={imageURL} alt="Weather-Image" />
        <h1 className='mt-5 text-7xl font-[SemiBold]'>{temp}°C</h1>
        <h2 className='mt-4 text-3xl font-[Regular]'>{text}</h2>
      </div>
      <div className="air-content flex items-center justify-between mt-15">
        <div className="humidity flex items-center gap-3">
          <div className="text-4xl">
            <LuWaves/>
          </div>
          <div>
            <h3 className='text-2xl font-[Regular]'>{humidity}%</h3>
            <h4 className='text-2xl font-[Regular]'>Humidity</h4>
          </div>
        </div>
        <div className="wind-speed flex items-center gap-3">
          <div className="text-4xl">
            <TbWind/>
          </div>
          <div>
            <h3 className='text-2xl font-[Regular]'>{windSpeed}Km/h</h3>
            <h4 className='text-2xl font-[Regular]'>Wind Speed</h4>
          </div>
        </div>
      </div>
    </>
  )
}

export default WeatherContent