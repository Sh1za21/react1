import React, { useState } from 'react';
import './App.css';

const App = () => {

  const sports = ["Футбол", "Баскетбол", "Волейбол", "Теннис", "Плавание"];
  const [selectedSport, setSelectedSport] = useState("");
  const [userName, setUserName] = useState("");
  

  const [members, setMembers] = useState([]);

  const handleAddMember = () => {
    if (selectedSport && userName) {
      const newMember = {
        id: Date.now(),
        name: userName,
        sport: selectedSport
      };
      setMembers([...members, newMember])
      setUserName("");
    } else {
      alert("Заполните все поля!");
    }
  };

  return (
    <div className="container">
      <h1>Запись в спортивные секции</h1>

      <div className="form">
        <select 
          value={selectedSport} 
          onChange={(e) => setSelectedSport(e.target.value)}
        >
          <option value="">Выберите секцию...</option>
          {sports.map((sport, index) => (
            <option key={index} value={sport}>{sport}</option>
          ))}
        </select>

        <input 
          type="text" 
          placeholder="Введите ваше имя" 
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <button onClick={handleAddMember}>Добавить меня</button>
      </div>

      <div className="members-list">
        <h2>Список участников:</h2>
        {members.length === 0 ? <p>Пока никого нет</p> : (
          <ul>
            {members.map((m) => (
              <li key={m.id}>
                <strong>{m.name}</strong> — секция: {m.sport}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;