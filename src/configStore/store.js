import {createStore} from 'redux';
import {weatherReducer} from "../reducers/weatherReducer.js";

const initialState = {
    weatherInfo: {},
    message: 'Enter city name',
};

export const store = createStore(weatherReducer, initialState);


