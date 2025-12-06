  import { useState } from "react";
  import axios from "axios";

  function AddStudentForm({ onStudentAdded }) {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [stuClass, setStuClass] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleAddStudent = (e) => {
      e.preventDefault();

      const newStudent = { name, age: Number(age), class: stuClass };

      axios.post("http://localhost:5000/api/students", newStudent)
        .then((res) => {
          onStudentAdded(res.data);
          setName("");
          setAge("");
          setStuClass("");

          setSuccessMessage("Thêm học sinh thành công!");
          setTimeout(() => setSuccessMessage(""), 3000);
        })
        .catch((err) => console.error("Lỗi khi thêm:", err));
    };

    return (
      <div style={{ marginTop: 20 }}>
        <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Họ tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Lớp"
            value={stuClass}
            onChange={(e) => setStuClass(e.target.value)}
            required
          />
          <button type="submit">Thêm học sinh</button>
        </form>
        {successMessage && <p style={{ color: 'green', marginTop: '5px' }}>{successMessage}</p>}
      </div>
    );
  }

  export default AddStudentForm;
