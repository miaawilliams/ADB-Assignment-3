const path = require('path');
const fs = require('fs/promises');
const {readHealthData} = require('../healthReader.js');

const testFilePath = path.join(__dirname, 'health-metrics.json');

const testHealthData = {
    user: 'TestUser',
    metrics: [
    {
        date: '2024-01-01',
        type: 'Sleep',
        duration: '7.5'
    }],
};

test('readHealthData returns data', async () => {
    const data = await readHealthData('./data/health-metrics.json');
    expect(data).toBeDefined();
});


beforeAll(async () => {
    await fs.writeFile(testFilePath, JSON.stringify(testHealthData));
});