
const https = require('https');

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

module.exports = async (req, res) => {
  try {
    const data = await fetchJSON('https://fantasy.premierleague.com/api/bootstrap-static/');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({
      elements: data.elements,
      teams: data.teams,
      events: data.events
    });
  } catch (e) {
    res.status(500).json({error: String(e)});
  }
};
