import React from 'react';
import './App.css';
import ProductCard from "./components/ProductCard";


function App() {
  // Data dinamis
  const student = {
    name: "Stefen Agus Waruwu",
    nim: "4233550029",
    major: "Ilmu Komputer"
  };

  const courses = ["Pengembangan Web Modren"];

  // Function untuk menampilkan data
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString();
  };

    return (
    <div className="App">
      <h1>Belajar JSX di React</h1>

      <div className="student-info">
        <h2>Informasi Mahasiswa</h2>
        <p>Nama: {student.name}</p>
        <p>NIM: {student.nim}</p>
        <p>Jurusan: {student.major}</p>
      </div>

      <div className="courses">
        <h3>Mata Kuliah:</h3>
        <ul>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>

      <div className="time">
        <p>Waktu saat ini: {getCurrentTime()}</p>
      </div>

      <div className="status">
        <p>Status: {student.nim ? "Terdaftar" : "Belum terdaftar"}</p>
      </div>

      {/* Komponen Latihan Mandiri */}
      <div className="product-list">
        <h2>Daftar Produk</h2>
        <ProductCard name="Laptop Advan" price={10000000} isAvailable={true} />
        <ProductCard name="Mouse ATLAS" price={250000} isAvailable={false} />
        <ProductCard name="Keyboard Esse" price={350000} isAvailable={true} />
      </div>
    </div>
  );
}

export default App;