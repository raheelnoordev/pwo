// app.js
// CommonJS startup wrapper for cPanel Setup Node.js App.
// Since cPanel uses Phusion Passenger under the hood, running an ES Module entry point directly
// can fail or crash. This file acts as a CommonJS compatible entry point that dynamically imports server.js.

import('./server.js');
