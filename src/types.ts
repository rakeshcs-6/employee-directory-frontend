export interface Employee {
    id: number;
    name: string;
    email: string;
}

export interface EmployeeRequest {
    name: string;
    email: string;
}

export interface ApiError {
    status: number;
    message: string;
    errors: Record<string, string>;
}