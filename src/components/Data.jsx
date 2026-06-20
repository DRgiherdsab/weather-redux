import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {API_KEY, baseUrl} from "../utils/constant.js";
import {useDispatch} from 'react-redux';
import {setMessage, setWeatherInfo} from '../actions/weatherActions.js';

const Data = () => {

    const dispatch = useDispatch();

    const getWeather = async city => {
        try {
            const response = await fetch(`${baseUrl}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

            if (!response.ok) {
                throw new Error('City not found');
            }

            const data = await response.json();

            dispatch(setWeatherInfo({
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: new Date(data.sys.sunset * 1000)
            }));

            dispatch(setMessage(''));
        } catch (error) {
            console.log(error);
            dispatch(setWeatherInfo({}));
            dispatch(setMessage('Enter correct city name'));
        }
    };

    return (
        <div>
            <Form getW={getWeather}/>
            <Weather/>
        </div>
    )
}

export default Data;