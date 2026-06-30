import { useEffect, useState } from "react";

function MemeGenerator() {
  const [memes, setMemes] = useState([]);
  const [selectedMeme, setSelectedMeme] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        setMemes(data.data.memes);

        if (data.data.memes.length > 0) {
          setSelectedMeme(0);
          setImage(data.data.memes[0].url);
        }
      });
  }, []);

  const handleChange = (e) => {
    const index = e.target.value;
    setSelectedMeme(index);
    setImage(memes[index].url);
  };

  return (
    <div className="container">

      <h1>🎭 Meme Generator</h1>

      <select value={selectedMeme} onChange={handleChange}>
        {memes.map((meme, index) => (
          <option key={meme.id} value={index}>
            {meme.name}
          </option>
        ))}
      </select>

      <div className="inputs">
        <input type="text" placeholder="Enter Top Text" />
        <input type="text" placeholder="Enter Bottom Text" />
      </div>

      {image && (
        <img
          src={image}
          alt="Meme"
          className="preview"
        />
      )}

      <div className="buttons">
        <button>Generate Meme</button>
        <button>Download Meme</button>
      </div>

    </div>
  );
}

export default MemeGenerator;