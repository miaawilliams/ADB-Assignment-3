const path = require('path');
const fs = require('fs');
const {readWorkouts, processWorkouts} = require('../workoutReader.js');

const testFilePath = path.join(__dirname, 'workouts.test.csv');

const testCSVData = `date,exercise,duration,calories
2024-01-01,Running,30,300
2024-01-02,Cycling,45,400
2024-01-03,Swimming,60,500
`;


beforeEach(() => {
    fs.writeFileSync(testFilePath, testCSVData);
});

afterEach(() => {
    if (fs.existsSync(testFilePath)) {
        fs.unlinkSync(testFilePath);
    }
});


test('readWorkouts returns data', async () => {
    const data = await readWorkouts(testFilePath);
    expect(data).toBeDefined();
    expect(data.length).toBe(3);
    expect(data[0].exercise).toBe('Running');
});
