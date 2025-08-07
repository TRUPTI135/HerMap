// admin controller 
// server/controllers/adminController.js
const getAnalytics = (req, res) => {
res.json({
totalIncidents: 32,
topLocations: ['Pune Station', 'Kothrud Bus Depot']
});
};

module.exports = { getAnalytics };