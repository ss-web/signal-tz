/* eslint-disable no-control-regex */
const fs = require('node:fs');

function readStdin() {
	try {
		return fs.readFileSync(0, 'utf8');
	} catch {
		return '';
	}
}

function json(out) {
	process.stdout.write(JSON.stringify(out));
}

const raw = readStdin();
let payload = {};
try {
	payload = raw ? JSON.parse(raw) : {};
} catch {
	payload = {};
}

const cmd = String(payload.command ?? '');

const riskyPatterns = [
	/\brm\s+-rf\b/i,
	/\brmdir\b/i,
	/\bdel\b/i,
	/\bRemove-Item\b/i,
	/\bformat\b/i,
	/\bdocker\s+system\s+prune\b/i,
	/\bgit\s+reset\s+--hard\b/i,
	/\bgit\s+clean\s+-f\b/i,
];

const isRisky = riskyPatterns.some((re) => re.test(cmd));

if (!cmd) {
	json({ permission: 'allow' });
	process.exit(0);
}

if (isRisky) {
	json({
		permission: 'ask',
		user_message: 'This command looks potentially destructive. Please review before running.',
		agent_message: `Hook flagged risky shell command: ${cmd}`,
	});
	process.exit(0);
}

json({ permission: 'allow' });
process.exit(0);
