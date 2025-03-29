import axios from 'axios';

// rota da api https://economia.awesomeapi.com.br/json/all

const api = axios.create({
    baseURL: 'https://economia.awesomeapi.com.br/'
});

export default api;