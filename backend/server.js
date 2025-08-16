const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const poubelleRoutes = require('./routes/poubelleRoutes');
const alertRoutes = require('./routes/alertRouter');
const tourneeRoutes = require('./routes/tourneeRouter');
const tourneePoubelleRoutes = require('./routes/tourneePoubelleRouter');
const historiqueRoutes = require('./routes/historiqueRouter');
const logRoutes = require('./routes/logRouter');
const userRoutes = require('./routes/userRouter');


dotenv.config();
const app = express();
app.use(cors({ origin: 'http://localhost:3000'}));

app.use(express.json());
// console.log('📦 Type de poubelleRoutes :', typeof poubelleRoutes);
app.use('/api/poubelles', poubelleRoutes); 
app.use('/api/alertes', alertRoutes);
app.use('/api/tournees', tourneeRoutes);
app.use('/api/tournee-poubelle', tourneePoubelleRoutes);
app.use('/api/historiques', historiqueRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/utilisateurs', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
