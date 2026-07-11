import seedSampleData from './utils/seedData.js';

seedSampleData()
  .then(() => {
    console.log('seed-ok');
    process.exit(0);
  })
  .catch((error) => {
    console.error('seed-error', error);
    process.exit(1);
  });
