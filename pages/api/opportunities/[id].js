import { readDB, writeDB } from '../../../backend/lib/db';
import { verifyToken, getTokenFromRequest } from '../../../backend/lib/auth';

export default async function handler(req, res) {
  const token = getTokenFromRequest(req);
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const { id } = req.query;
  const db = await readDB();

  const oppIndex = db.opportunities.findIndex(opp => opp.id === id);
  if (oppIndex === -1) {
    return res.status(404).json({ message: 'Opportunity not found' });
  }

  const opportunity = db.opportunities[oppIndex];

  // Check permissions
  if (user.role === 'rep' && opportunity.ownerId !== user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  if (req.method === 'PUT') {
    const { title, value, stage } = req.body;

    db.opportunities[oppIndex] = {
      ...opportunity,
      title: title || opportunity.title,
      value: value !== undefined ? value : opportunity.value,
      stage: stage || opportunity.stage
    };

    await writeDB(db);
    return res.status(200).json(db.opportunities[oppIndex]);
  }

  if (req.method === 'DELETE') {
    db.opportunities.splice(oppIndex, 1);
    await writeDB(db);
    return res.status(200).json({ message: 'Opportunity deleted' });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}