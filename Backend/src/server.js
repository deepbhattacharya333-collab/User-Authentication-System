import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';
import { seedAdmin } from './utils/seedAdmin.js';

const port = process.env.PORT || 5000;

async function start() {
  try {
    await connectDatabase(process.env.MONGODB_URI);
    await seedAdmin();

    createApp().listen(port, () => {
      console.log(`API listening on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
}

start();
