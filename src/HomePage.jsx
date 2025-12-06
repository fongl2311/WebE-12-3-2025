import { useState, useEffect } from 'react';
import axios from 'axios';
import AddStudentForm from './AddStudentForm';
import { Link } from 'react-router-dom';

function HomePage() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleStudentAdded = (newStudent) => {
    setStudents(prev => [...prev, newStudent]);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Danh sách sinh viên</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Tên</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Tuổi</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Lớp</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{s.name}</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{s.age}</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{s.class}</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                <Link 
                  to={`/edit/${s._id}`} 
                  style={{ textDecoration: 'none', color: 'white', backgroundColor: '#4CAF50', padding: '6px 12px', borderRadius: '4px' }}
                >
                  Sửa
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ backgroundColor: '#2a85cfff', padding: '20px', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '20px' }}>Thêm học sinh mới</h3>
        <AddStudentForm onStudentAdded={handleStudentAdded} />
      </div>
    </div>
  );
}

export default HomePage;
