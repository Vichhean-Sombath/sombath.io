const fs = require('fs');
let content = fs.readFileSync('D:/Completed Project/Sombath.io/src/components/ProjectCard.tsx', 'utf8');

content = content.replace(
  'style={{ backgroundImage: `url(${image})`, height: "300px", width: "100%", backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}',
  'style={{ backgroundImage: `url(${image})`, aspectRatio: "16 / 9", width: "100%", backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}'
);

fs.writeFileSync('D:/Completed Project/Sombath.io/src/components/ProjectCard.tsx', content, 'utf8');
console.log('Done');
