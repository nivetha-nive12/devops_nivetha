import React, { useState } from 'react';

function App() {
  const [word, setWord] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWord = async () => {
    if (!word.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      if (!response.ok) throw new Error('Word not found');
      const result = await response.json();
      setData(result[0]); 
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWord();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Dictionary App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Enter a word"
        
        />
        <button type="submit" style={{ padding: '10px' }}>Search</button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {data && (
        <div>
          <h2>{data.word}</h2>
          {data.meanings.map((meaning, idx) => (
            <div key={idx}>
              <h3>{meaning.partOfSpeech}</h3>
              <h4>Definitions:</h4>
              <ul>
                {meaning.definitions.map((def, i) => (
                  <li key={i}>
                    <strong>Definition:</strong> {def.definition}
                    {def.example && <p><strong>Example:</strong> {def.example}</p>}
                  </li>
                ))}
              </ul>
              {meaning.synonyms && meaning.synonyms.length > 0 && (
                <div>
                  <h4>Synonyms:</h4>
                  <ul>
                    {meaning.synonyms.map((syn, i) => (
                      <li key={i}>{syn}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <footer>
        <p>Created by Nivetha</p>
      </footer>
    </div>
  );
}

export default App;
