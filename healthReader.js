const fs = require('fs/promises');

async function readHealthData() {
    try {
        const data = await fs.readFile('data/health-metrics.json', 'utf8');
        const healthMetrics = JSON.parse(data);
        return data;  
              
    } catch (error) {
        console.error('Error reading health data:', error);
    }
    
}

readHealthData();



module.exports = {
    readHealthData
};