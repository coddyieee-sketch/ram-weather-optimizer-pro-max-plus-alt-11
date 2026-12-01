import React, { useState, useEffect } from 'react';
import { FiSettings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [ramUsage, setRamUsage] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8000/weather-data')
      .then(response => {
        setWeatherData(response.data);
      })
      .catch(error => {
        console.error(error);
      });

    axios.get('http://localhost:8000/ram-usage')
      .then(response => {
        setRamUsage(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    axios.post('http://localhost:8000/submit-data', formData)
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  };

  return (
    <div className={`flex flex-col h-screen ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <header className="flex justify-between items-center py-4 px-6 bg-white/10 backdrop-blur-md">
        <h1 className="text-2xl font-bold">RAM Weather Optimizer Pro Max Plus Alt 11</h1>
        <button className="p-2 rounded-full hover:bg-slate-100" onClick={handleDarkModeToggle}>
          <FiSettings size={24} />
        </button>
      </header>
      <main className="flex-1 overflow-y-auto">
        <section className="py-6 px-6">
          <h2 className="text-xl font-bold">Weather Data</h2>
          <ul>
            {Object.keys(weatherData).map((key, index) => (
              <li key={index}>{key}: {weatherData[key]}</li>
            ))}
          </ul>
        </section>
        <section className="py-6 px-6">
          <h2 className="text-xl font-bold">RAM Usage</h2>
          <p>{ramUsage}%</p>
          <progress className="w-full h-4" value={ramUsage} max={100} />
        </section>
        <section className="py-6 px-6">
          <h2 className="text-xl font-bold">Submit Data</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="key" placeholder="Key" className="w-full p-2 mb-4" />
            <input type="text" name="value" placeholder="Value" className="w-full p-2 mb-4" />
            <button type="submit" className="p-2 rounded-full bg-slate-100 hover:bg-slate-200">Submit</button>
          </form>
        </section>
      </main>
      <footer className="py-4 px-6 bg-white/10 backdrop-blur-md">
        <p>&copy; 2023 RAM Weather Optimizer Pro Max Plus Alt 11</p>
      </footer>
    </div>
  );
}

export default App;