import axios from "axios";

const axiosConfig = async (method, url, data, headers) => {
    return await axios({
        method,
        url,
        data,
        headers
    });
};

export default axiosConfig;