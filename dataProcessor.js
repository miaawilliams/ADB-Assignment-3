require('dotenv').config();
const {readHealthData} = require('./healthReader.js');
const {readWorkouts, processWorkouts} = require('./workoutReader.js')


console.log(process.env.USER_NAME);
console.log(process.env.WEEKLY_GOAL);




async function main() { 
    try {
        const userName = process.env.USER_NAME;
        const weeklyGoal = parseFloat(process.env.WEEKLY_GOAL);

        console.log('Hello,', userName);
        console.log('Your weekly workout goal is:', weeklyGoal, 'minutes');

        const workoutSummary = await processWorkouts('data/workouts.csv');
        const healthData = await readHealthData();

        console.log('Workout Summary:', workoutSummary);
        console.log('Health Data:', healthData);

        if (workoutSummary.totalDuration >= weeklyGoal) {
            console.log('Congrats! You have met your weekly workout goal!');
        } else {
            console.log('Almost there! You need', weeklyGoal - workoutSummary.totalDuration, 'more minutes to go to reach your set goal.');
        }
    
    } catch (error) {
        console.error('Error in the main function:', error);
    }
}
    
main();    


        
