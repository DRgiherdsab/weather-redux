import {useSelector} from "react-redux";

const Weather = () => {
    const weatherInfo = useSelector(state => state.weatherInfo);
    const message = useSelector(state => state.message);



    if (message) {
        return (
            <div className={'infoWeath'}>
                {message}
            </div>
        )
    } else {
        return (
            <div className={'infoWeath'}>
                <p>Location: {weatherInfo.country}, {weatherInfo.city}</p>
                <p>Temp: {weatherInfo.temp}</p>
                <p>Pressure: {weatherInfo.pressure}</p>
                <p>Sunset: {weatherInfo.sunset?.toLocaleTimeString()}</p>
            </div>
        )
    }

}

export default Weather;