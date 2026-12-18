async function activate(){

    let location = await document.getElementById('field').value;
    try{
    let weatherData = await fetch(`https://wttr.in/${location}?format=j1`);
    let formattedData = await weatherData.json();
    

    document.getElementById('container').innerHTML=`<h1>Temperature ${formattedData.current_condition[0].temp_C}</h1>
    <p>Humidity ${formattedData.current_condition[0].humidity}</p>
    <p>Feels like ${formattedData.current_condition[0].FeelsLikeC}</p>
    <p>Observation time ${formattedData.current_condition[0].observation_time}</p>
    `
    }catch(error){
        console.error(error.message);
    }
}