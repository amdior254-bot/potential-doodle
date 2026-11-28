import React, { useRef, useState } from 'react';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);

  const uploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d');
        context?.drawImage(image, 0, 0);
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const exportImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1>Image Editor</h1>
      <input type="file" accept="image/*" onChange={uploadImage} />
      <button onClick={() => setRotation((value) => value + 90)}>Rotate</button>
      <button onClick={exportImage}>Export PNG</button>
      <div style={{ marginTop: 24, overflow: 'auto' }}>
        <canvas
          ref={canvasRef}
          style={{ maxWidth: '100%', transform: `rotate(${rotation}deg)` }}
        />
      </div>
    </main>
  );
}
