const axios = require('axios');

module.exports = async (req, res) => {
  // En Vercel los parámetros vienen en req.query
  const tipo = req.query.tipo || 'scoreboard';
  const fechaReq = req.query.fecha || ''; 
  let url = '';

  if (tipo === 'posiciones') {
    url = 'https://site.api.espn.com/apis/v2/sports/soccer/arg.1/standings';
  } else {
    url = `https://site.api.espn.com/apis/site/v2/sports/soccer/arg.1/scoreboard${fechaReq ? '?dates=' + fechaReq : ''}`;
  }

  try {
    const { data } = await axios.get(url, { timeout: 8000 });
    
    // Configuramos los headers de CORS directamente
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ 
      error: 'Error al conectar con ESPN', 
      detalle: error.message 
    });
  }
};