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
    let leads = db.leads;
    
    // Filter leads based on role
    if (user.role === 'rep') {
      leads = leads.filter(lead => lead.ownerId === user.id);
    }
    
    return res.status(200).json(leads);
  }

  if (req.method === 'POST') {
    const { name, email, phone, status = 'New' } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email required' });
    }

    const newLead = {
      id: generateId('l'),
      name,
      email,
      phone: phone || '',
      status,
      ownerId: user.id
    };

    db.leads.push(newLead);
    await writeDB(db);

    return res.status(201).json(newLead);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}