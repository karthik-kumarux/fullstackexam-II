import { useState, useEffect } from 'react';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const newErrors = {};
    
    if (name && name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (phone && !/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    if (department && department === '') {
      newErrors.department = 'Please select a department';
    }
    
    setErrors(newErrors);
  }, [name, email, phone, department]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0 && name && email && phone && department) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <div>
      <h1>Employee Registration</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
        </div>

        <div>
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
        </div>

        <div>
          <label>Phone:</label>
          <input 
            type="text" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
          />
          {errors.phone && <p style={{color: 'red'}}>{errors.phone}</p>}
        </div>

        <div>
          <label>Department:</label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">Select</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>
          {errors.department && <p style={{color: 'red'}}>{errors.department}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
