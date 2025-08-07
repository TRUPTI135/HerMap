// user controller 
// server/controllers/userController.js
const getIncidents = (req, res) => {
res.json([
{ id: 1, location: 'Pune Station', category: 'harassment' },
{ id: 2, location: 'Kothrud Bus Depot', category: 'theft' }
]);
};

module.exports = { getIncidents };