import { readDB, writeDB } from '../../../backend/lib/db';
import { verifyToken, getTokenFromRequest, hashPassword, comparePassword } from '../../../backend/lib/auth';

export default async function handler(req, res) {
  const token = getTokenFromRequest(req);
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const db = await readDB();
  const userIndex = db.users.findIndex(u => u.id === user.id);
  
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (req.method === 'GET') {
    const currentUser = db.users[userIndex];
    return res.status(200).json({
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      role: currentUser.role
    });
  }

  if (req.method === 'PUT') {
    const { name, email, currentPassword, newPassword } = req.body;
    const currentUser = db.users[userIndex];

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // Check if email is already taken by another user
    const emailExists = db.users.find(u => u.email === email && u.id !== user.id);
    if (emailExists) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Handle password change
    let hashedPassword = currentUser.password;
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ message: 'Current password required to change password' });
      }

      const isValidPassword = await comparePassword(currentPassword, currentUser.password);
      if (!isValidPassword) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }

      hashedPassword = await hashPassword(newPassword);
    }

    // Update user
    db.users[userIndex] = {
      ...currentUser,
      name,
      email,
      password: hashedPassword
    };

    await writeDB(db);

    return res.status(200).json({
      id: db.users[userIndex].id,
      name: db.users[userIndex].name,
      email: db.users[userIndex].email,
      role: db.users[userIndex].role
    });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}