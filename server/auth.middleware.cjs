const crypto = require('crypto');

const ROLES = ['quality-inspector', 'production-supervisor'];

const hashPassword = (password, salt) => crypto.scryptSync(password, salt, 32).toString('hex');

const publicUser = (user) => ({id: user.id, username: user.username, role: user.role});

module.exports = (req, res, next) => {
    const db = req.app.db;

    if (req.method === 'POST' && req.path === '/authentication/sign-up') {
        const {username, password, role} = req.body || {};
        if (!username || !password || !ROLES.includes(role)) {
            return res.status(400).json({message: 'Username, password and a valid role are required'});
        }
        const users = db.get('users');
        if (users.find({username}).value()) {
            return res.status(409).json({message: 'Username already exists'});
        }
        const salt = crypto.randomBytes(16).toString('hex');
        const id = Math.max(0, ...users.value().map((user) => Number(user.id) || 0)) + 1;
        users.push({id, username, role, salt, passwordHash: hashPassword(password, salt)}).write();
        return res.status(200).json({message: 'User created successfully'});
    }

    if (req.method === 'POST' && req.path === '/authentication/sign-in') {
        const {username, password} = req.body || {};
        const user = username ? db.get('users').find({username}).value() : null;
        const valid = !!user && crypto.timingSafeEqual(
            Buffer.from(hashPassword(String(password ?? ''), user.salt), 'hex'),
            Buffer.from(user.passwordHash, 'hex')
        );
        if (!valid) {
            return res.status(401).json({message: 'Invalid username or password'});
        }
        return res.status(200).json({...publicUser(user), token: crypto.randomBytes(24).toString('hex')});
    }

    if (req.method === 'GET' && req.path === '/users') {
        return res.status(200).json(db.get('users').value().map(publicUser));
    }

    next();
};
