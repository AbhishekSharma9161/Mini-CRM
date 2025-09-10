import { readDB, writeDB, generateId } from '../../../../backend/lib/db';
import { verifyToken, getTokenFromRequest } from '../../../../backend/lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const token = getTokenFromRequest(req);
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const { id } = req.query;
  const { title, value } = req.body;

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

  // Create opportunity
  const opportunity = {
    id: generateId('o'),
    title: title || `${lead.name} - Opportunity`,
    value: value || 0,
    stage: 'Discovery',
    ownerId: lead.ownerId,
    leadId: lead.id
  };

  // Update lead status to Qualified
  db.leads[leadIndex].status = 'Qualified';
  db.opportunities.push(opportunity);

  await writeDB(db);

  return res.status(201).json({
    lead: db.leads[leadIndex],
    opportunity
  });
}