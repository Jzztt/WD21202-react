import axios from "axios"
export interface IRegisterPayload {
    email: string;
    password: string;
}
export interface ILoginPayload extends IRegisterPayload {}
const API_URL = "http://localhost:3000";
const register = async (payload: IRegisterPayload) => {
    try {
        await axios.post(API_URL + "/register", payload)
    } catch (error) {
        console.log(error);
    }
}
const Login = async (payload: ILoginPayload) => {
    try {
       const {data} = await axios.post(API_URL + "/login", payload)
       return data;
    } catch (error) {
        console.log(error);
    }

};
export const authServices = {
    register,
    Login
}