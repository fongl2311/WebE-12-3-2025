import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch(err => {
        setError('Lỗi khi lấy dữ liệu học sinh');
        console.error(err);
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedStudent = { name, age: Number(age), class: stuClass };

    axios.put(`http://localhost:5000/api/students/${id}`, updatedStudent)
      .then(() => {
        setSuccessMessage('Cập nhật thành công!');
        setTimeout(() => navigate('/'), 2000);
      })
      .catch(err => {
        setError('Lỗi khi cập nhật học sinh');
        console.error(err);
      });
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Sửa thông tin học sinh</h2>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {successMessage && <p style={{ color: 'green', textAlign: 'center' }}>{successMessage}</p>}

      <form 
        onSubmit={handleSubmit} 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '15px', 
          backgroundColor: '#f9f9f9', 
          padding: '25px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
        }}
      >
        <input 
          type="text" 
          placeholder="Họ tên" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input 
          type="number" 
          placeholder="Tuổi" 
          value={age} 
          onChange={e => setAge(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input 
          type="text" 
          placeholder="Lớp" 
          value={stuClass} 
          onChange={e => setStuClass(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          style={{ 
            padding: '12px', 
            borderRadius: '4px', 
            border: 'none', 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            fontWeight: 'bold', 
            cursor: 'pointer', 
            transition: 'background-color 0.3s' 
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4CAF50'}
        >
          Lưu thay đổi
        </button>
      </form>
    </div>
  );
}

export default EditStudent;
