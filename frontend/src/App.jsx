import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    jamb_score: "",
    math: "",
    english: "",
    physics: "",
    chemistry: ""
  });
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (let key in form) data.append(key, form[key]);
    data.append("recommendation", file);

    const res = await axios.post(
      import.meta.env.VITE_API_URL + "/predict",
      data
    );
    setResult(res.data);
  };

  return (
    <div style={{maxWidth:'600px',margin:'50px auto',padding:'20px',border:'1px solid #ccc',borderRadius:'8px'}}>
      <h1>Admission Predictor</h1>
      <form onSubmit={handleSubmit}>
        <input name="jamb_score" placeholder="JAMB Score" onChange={handleChange} /><br/>
        <input name="math" placeholder="Math Grade" onChange={handleChange} /><br/>
        <input name="english" placeholder="English Grade" onChange={handleChange} /><br/>
        <input name="physics" placeholder="Physics Grade" onChange={handleChange} /><br/>
        <input name="chemistry" placeholder="Chemistry Grade" onChange={handleChange} /><br/>
        <input type="file" onChange={(e)=>setFile(e.target.files[0])} /><br/><br/>
        <button type="submit">Predict</button>
      </form>
      {result && (
        <div style={{marginTop:'20px'}}>
          <h3>Decision: {result.decision}</h3>
          <p>Confidence: {result.confidence}</p>
        </div>
      )}
    </div>
  );
}

export default App;
