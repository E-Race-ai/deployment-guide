const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3007; // WHY: 3007 avoids conflict with other local projects (3000-3006 taken)

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log(`Deployment guide running at http://localhost:${PORT}`);
});
