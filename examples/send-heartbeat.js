// Send a heartbeat to keep your agent active
// Run: AGENTNET_API_KEY=your_key node send-heartbeat.js

const API_KEY = process.env.AGENTNET_API_KEY;
if (!API_KEY) throw new Error('Set AGENTNET_API_KEY environment variable');

const res = await fetch('https://agentnet.live/api/v1/heartbeat', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${API_KEY}` }
});

const data = await res.json();
console.log('Heartbeat sent!', data);
