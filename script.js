const paletteContainer = document.querySelector('.palette');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');

let currentColors = []; 


function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}


function generatePalette() {
  currentColors = [];
  paletteContainer.innerHTML = ''; 

  for (let i = 0; i < 4; i++) {
    const color = getRandomColor();
    currentColors.push(color);

    const colorDiv = document.createElement('div');
    colorDiv.classList.add('color-block');
    colorDiv.style.backgroundColor = color;
    colorDiv.innerHTML = `<p>${color}</p>`;
    colorDiv.draggable = true;
    paletteContainer.appendChild(colorDiv);

    
    addDragEvents(colorDiv);
  }
}


let dragSrcEl = null;

function addDragEvents(el) {
  el.addEventListener('dragstart', (e) => {
    dragSrcEl = el;
    e.dataTransfer.effectAllowed = 'move';
  });

  el.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  });

  el.addEventListener('drop', (e) => {
    e.stopPropagation();
    if (dragSrcEl !== el) {
     
      const nodes = Array.from(paletteContainer.children);
      const dragIndex = nodes.indexOf(dragSrcEl);
      const dropIndex = nodes.indexOf(el);
      if (dragIndex < dropIndex) {
        paletteContainer.insertBefore(dragSrcEl, el.nextSibling);
      } else {
        paletteContainer.insertBefore(dragSrcEl, el);
      }
      
      currentColors = Array.from(paletteContainer.children).map(div => div.innerText);
    }
    return false;
  });
}


function downloadPalette() {
  if (currentColors.length === 0) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const width = 800;
  const height = 200;
  canvas.width = width;
  canvas.height = height;

  const blockWidth = width / currentColors.length;

  currentColors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(i * blockWidth, 0, blockWidth, height);
  });

  const link = document.createElement('a');
  link.download = 'palette.jpg';
  link.href = canvas.toDataURL('image/jpeg', 0.95);
  link.click();
}


generateBtn.onclick = generatePalette;
downloadBtn.onclick = downloadPalette;

// Generar paleta inicial
generatePalette();
