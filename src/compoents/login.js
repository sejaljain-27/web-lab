import React, { useState } from "react";
import "./login.css";

function Login() {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		// Simple validation (for demo)
		if (!username || !password) {
			setError("Please enter both username and password.");
			return;
		}
		setError("");
		// Add login logic here
		alert(`Logged in as ${username}`);
	};

	return (
		<div className="login-container">
			<form className="login-form" onSubmit={handleSubmit}>
				<h2>Login</h2>
				<label htmlFor="username">Username</label>
				<input
					type="text"
					id="username"
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					placeholder="Enter your username"
				/>
				<label htmlFor="password">Password</label>
				<input
					type="password"
					id="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					placeholder="Enter your password"
				/>
				{error && <div style={{ color: "#d32f2f", fontSize: "0.95rem" }}>{error}</div>}
				<button type="submit">Login</button>
			</form>
		</div>
	);
}

export default Login;
