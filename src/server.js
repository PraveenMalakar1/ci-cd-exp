import { createApp } from './app.js';

const port = process.env.PORT ?? 3000;
const server = createApp().listen(port, () => console.log(`Listening on http://localhost:${port}`));

// As PID 1 in a container, Node ignores SIGTERM unless it is handled.
// Finish open requests, then exit.
process.on('SIGTERM', () => server.close());
