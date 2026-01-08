const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Snyk scan target'));
app.listen(3000, () => console.log('Running'));
