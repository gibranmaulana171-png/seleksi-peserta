import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
    {nama:'Tareeq', nilaiUjian:'85'},
    {nama:'ziyad', nilaiUjian:'60'},
    {nama:'Asiah', nilaiUjian:'92'},
    {nama:'Fulan', nilaiUjian:'70'},
    {nama:'Khadijah', nilaiUjian:'88'},
    
  ];
//tugas pertama
const pesertaLolos = calonPeserta.filter(peserta => peserta.nilaiUjian >= 80);
console.log(pesertaLolos);

//tugas kedua
const daftarNamaLolos = calonPeserta.map(peserta => peserta.nama);
console.log("daftar peserta lolos",daftarNamaLolos);


  return (
    <>
      <div>
        <h1>daftar peserta lolos</h1>

        <h2>daftar peserta</h2>

        <ul>
          {pesertaLolos.map((peserta, index) => (
              <li>{peserta.nilaiUjian} - {peserta.nama}</li>
          ))}
        </ul>

        <h2>
          yg lolos
        </h2>
          <ul>
            {daftarNamaLolos.map((peserta, index) =>(
              <li>{peserta}</li>
            ))}
          </ul>

      </div>
    </>
  )
}

export default App
