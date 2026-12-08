import { text } from 'node:stream/consumers';

const targetRps = parseInt(process.argv[2] ?? '', 10) ?? 3001;

const input = await text(process.stdin);

const { summary: { successRate, requestsPerSec } } = JSON.parse(input);

const pass = successRate > .9999 && Math.abs(targetRps - requestsPerSec) / targetRps < .01;

if (pass) {
    console.log('PASS');
} else {
    console.log('FAIL');
    console.error({
        successRate,
        targetRps,
        requestsPerSec,
        pass
    });
    process.exit(1);
}
