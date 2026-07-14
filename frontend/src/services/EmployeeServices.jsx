import axios from "axios";

const Base_URL = "http://localhost:8080/employees";

export const getEmployees = async () => {
    try {
        const response = await axios.get(Base_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching employees:", error);
        throw error;
    }
};

export const addEmployee = async (employee) => {
    try {
        console.log(employee);
        const response = await axios.post(Base_URL, employee);
        return response.data;
    } catch (error) {
        console.error("Error adding employee:", error);
        throw error;
    }
};

export const updateEmployee = async (id, employee) => {
    try {
        const response = await axios.put(`${Base_URL}/${id}`, employee);
        return response.data;
    } catch (error) {
        console.error("Error updating employee:", error);
        throw error;
    }
};

export const deleteEmployee = async (id) => {
    try {
        const response = await axios.delete(`${Base_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting employee:", error);
        throw error;
    }
};