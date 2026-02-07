const fs = require('fs');
const csv = require('csv-parser');

async function readWorkouts(filepath) {
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(filepath)
            .pipe(csv())
            .on('data', (row) => {
                results.push(row);
            })
            .on('end', () => {
                resolve(results);
            })
            .on('error', (error) => {
                reject(error);
            });
    });
}

async function processWorkouts(filepath) {
    try {
        const workouts = await readWorkouts(filepath);

        let totalDuration = 0;
        for (let i = 0; i < workouts.length; i++) {
            const workout = workouts[i];
            totalDuration += parseFloat(workout.duration);
    }
    console.log('Number of workout entries:', workouts.length);
    console.log('Total workout duration:', totalDuration);

    return {
        totalEntries: workouts.length,
        totalDuration: totalDuration
    };

} catch (error) {
    console.error('Error processing workouts:', error);
    }
}




module.exports = {
    readWorkouts,
    processWorkouts
};