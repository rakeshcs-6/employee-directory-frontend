import { useEffect, useState } from "react";
import { getEmployees, createEmployee } from "./api";
import type { Employee } from "./types";
import "./App.css";

function App() {

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        loadEmployees();
    }, []);

    async function loadEmployees(): Promise<void> {
        try {
            setLoading(true);
            setError("");

            const data = await getEmployees();
            setEmployees(data);

        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ): Promise<void> {

        event.preventDefault();

        try {
            setError("");

            const newEmployee = await createEmployee({
                name,
                email
            });

            setEmployees(previous => [...previous, newEmployee]);

            setName("");
            setEmail("");

        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );
        }
    }

    return (
        <div className="container">

            <h1>Employee Directory</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Employee name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Employee email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <button type="submit">
                    Add Employee
                </button>

            </form>

            {error && <p className="error">{error}</p>}

            <h2>Employees</h2>

            {loading ? (
                <p>Loading employees...</p>
            ) : (
                <ul>
                    {employees.map((employee: Employee) => (
                        <li key={employee.id}>
                            <strong>{employee.name}</strong>
                            <span>{employee.email}</span>
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default App;