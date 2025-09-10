import { readDB, writeDB, generateId } from '../../../backend/lib/db';
import { verifyToken, getTokenFromRequest } from '../../../backend/lib/auth';

export default async function handler(req, res) {
  const token = getTokenFromRequest(req);
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const db = await readDB();

  if (req.method === 'GET') {
    let opportunities = db.opportunities;
    
    // Filter opportunities based on role
    if (user.role === 'rep') {
      opportunities = opportunities.filter(opp => opp.ownerId === user.id);
    }
    
    return res.status(200).json(opportunities);
  }

  if (req.method === 'POST') {
    const { title, value, stage = 'Discovery' } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title required' });
    }

    const newOpportunity = {
      id: generateId('o'),
      title,
      value: value || 0,
      stage,
      ownerId: user.id
    };

    db.opportunities.push(newOpportunity);
    await writeDB(db);

    return res.status(201).json(newOpportunity);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}