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

  const leadIndex = db.leads.findIndex(lead => lead.id === id);
  if (leadIndex === -1) {
    return res.status(404).json({ message: 'Lead not found' });
  }

  const lead = db.leads[leadIndex];

  // Check permissions
  if (user.role === 'rep' && lead.ownerId !== user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  if (req.method === 'PUT') {
    const { name, email, phone, status } = req.body;

    db.leads[leadIndex] = {
      ...lead,
      name: name || lead.name,
      email: email || lead.email,
      phone: phone || lead.phone,
      status: status || lead.status
    };

    await writeDB(db);
    return res.status(200).json(db.leads[leadIndex]);
  }

  if (req.method === 'DELETE') {
    db.leads.splice(leadIndex, 1);
    await writeDB(db);
    return res.status(200).json({ message: 'Lead deleted' });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}