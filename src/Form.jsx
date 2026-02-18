import React, { useState } from 'react';

const Form = () => {

  const [state, setState] = useState({
    name: '',
    gender: '',
    role: '',
    salary: ''
  });

  function handleInput(e) {
    setState({ ...state, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    let res = await fetch("http://localhost:8080/api/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });

    if (res.ok) {
      alert("Role added successfully");
      setState({ name: '', gender: '', role: '', salary: '' });
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: '400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          padding: '20px',
          backgroundColor: '#1a1a1a',
          borderRadius: '10px',
          boxShadow: '0 0 10px #00ffff50'
        }}
      >

        <h2 style={{ textAlign: 'center' }}>Add Employee Role</h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={state.name}
          onChange={handleInput}
          required
        />

        {/* Gender Section */}
        <div>
          <label style={{ marginRight: '15px' }}>Gender:</label>

          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={state.gender === "Male"}
              onChange={handleInput}
              style={{ marginRight: '5px' }}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={state.gender === "Female"}
              onChange={handleInput}
              style={{ marginRight: '5px' }}
            />
            Female
          </label>
        </div>

        {/* Role */}
        <select
          name="role"
          value={state.role}
          onChange={handleInput}
          required
        >
          <option value="">Select Role</option>
          <option value="IT">IT</option>
          <option value="Non-IT">Non-IT</option>
        </select>

        {/* Salary */}
        <input
          type="number"
          name="salary"
          placeholder="Enter Salary"
          value={state.salary}
          onChange={handleInput}
          required
        />

        <button type="submit">Add Role</button>

      </form>
    </div>
  );
};

export default Form;
