import commonAPI from "./axios";
import { serverURL } from "./serverURL";

// Add new employee
export const addUserDetailsAPI = async (userDetails) => {
    return await commonAPI(`${serverURL}/userdetails`, "POST", userDetails);
};

// Get all employees
export const getAllUserDetailsAPI = async () => {
    return await commonAPI(`${serverURL}/userdetails`, "GET", "");
};

// Get single employee by ID
export const getUserDetailsByIdAPI = async (id) => {
    return await commonAPI(`${serverURL}/userdetails/${id}`, "GET", "");
};

// Update employee
export const updateUserDetailsAPI = async (id, userDetails) => {
    return await commonAPI(`${serverURL}/userdetails/${id}`, "PUT", userDetails);
};

// Delete employee
export const deleteUserDetailsAPI = async (id) => {
    return await commonAPI(`${serverURL}/userdetails/${id}`, "DELETE", "");
};