import axios from "axios"
export interface IStudent {
    id: number;
    name: string;
    email: string;
    mssv: string;
}

const API_URL = "http://localhost:3000";
const createStudent = async (studentData: Omit<IStudent, "id">) => {
    try {
        await axios.post(`${API_URL}/students`, studentData)
    } catch (error) {
        console.log(error)
    }
}

const fetchStudents = async (): Promise<IStudent[]> => {
    const { data } = await axios.get<IStudent[]>(`${API_URL}/students`)
    return data
}

const getStudentById = async (id: number): Promise<IStudent> => {
    const { data } = await axios.get<IStudent>(API_URL + "/students/" + id)
    return data
}

const updateStudent = async (studentData: Omit<IStudent,"id">,id:Number): Promise<IStudent> => {
    const { data } = await axios.put<IStudent>(`${API_URL}/students/${id}`, studentData)
    return data
}

const deleteStudent = async (id: number): Promise<IStudent> => {
    const { data } = await axios.delete<IStudent>(`${API_URL}/students/${id}`)
    return data
}

export const StudentService = {
    createStudent,
    fetchStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}