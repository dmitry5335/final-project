import axios from "axios";

const api = axios.create({
    // ИСПРАВЛЕНО: Убираем явный IP и порт 8000. Запросы пойдут через Nginx шлюз.
    baseURL: "http://localhost/api",

    withCredentials: true,

    xsrfCookieName: "csrftoken",

    xsrfHeaderName: "X-CSRFToken",
});

export default api;
