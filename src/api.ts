import type { Employee, EmployeeRequest } from "./types";

const API_URL = "http://localhost:8080/api/employees";

export async function getEmployees(): Promise<Employee[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch employees");
    }

    return response.json() as Promise<Employee[]>;
}

export async function createEmployee(
    employee: EmployeeRequest
): Promise<Employee> {

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (!response.ok) {
        throw new Error("Failed to create employee");
    }

    return response.json() as Promise<Employee>;
}