import React, { useEffect, useState } from 'react'
import axios from 'axios'


export default function ApiWidgets(){
const [advice, setAdvice] = useState('')
const [quote, setQuote] = useState('')
const [catFact, setCatFact] = useState('')
const [weather, setWeather] = useState(null)


useEffect(()=>{
axios.get('https://api.adviceslip.com/advice')
.then(r=> setAdvice(r.data?.slip?.advice || 'No advice'))
.catch(()=>{})


axios.get('https://api.quotable.io/random')
.then(r=> setQuote(r.data?.content || 'No quote'))
.catch(()=>{})


axios.get('https://catfact.ninja/fact')
.then(r=> setCatFact(r.data?.fact || 'No fact'))
.catch(()=>{})


// Weather for Kathmandu by default (lat 27.7 lon 85.3) using open-meteo free API
axios.get('https://api.open-meteo.com/v1/forecast?latitude=27.7&longitude=85.3&current_weather=true')
.then(r=> setWeather(r.data?.current_weather || null))
.catch(()=>{})


}, [])


return (
<div className="container">
<div className="card">
<h2>API Widgets</h2>
<div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
<div className="card">
<h4>Random Advice</h4>
<p>{advice}</p>
</div>
<div className="card">
<h4>Random Quote</h4>
<p>{quote}</p>
</div>
<div className="card">
<h4>Cat Fact</h4>
<p>{catFact}</p>
</div>
<div className="card">
<h4>Weather (Kathmandu)</h4>
{weather ? (
<div>
<div>Temp: {weather.temperature}°C</div>
<div>Windspeed: {weather.windspeed} m/s</div>
</div>
) : <p>Loading...</p>}
</div>
</div>
</div>
</div>
)
}