import axios from "axios";

import { User } from "../types/user";

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getUsers = async (): Promise<User[]> => {
    const response = await axios.get<User[]>(
        `${BASE_URL}/users`,
    );

    return response.data;
};