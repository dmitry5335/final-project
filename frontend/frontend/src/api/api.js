import axios from "axios";

const api = axios.create({
    // Относительный путь: браузер сам подставит адрес сайта (localhost или IP сервера),
    // а запрос /api уйдёт через Nginx-шлюз в Django. Работает и локально, и на сервере.
    baseURL: "/api",

    withCredentials: true,

    xsrfCookieName: "csrftoken",

    xsrfHeaderName: "X-CSRFToken",
});

export default api;
