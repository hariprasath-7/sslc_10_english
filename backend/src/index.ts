import app from './app';
import { config } from './config';

app.listen(config.port, () => {
  console.log(`Magizh English API running on http://localhost:${config.port}`);
});
