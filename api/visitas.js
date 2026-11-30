module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') { res.setHeader('Allow','GET, POST'); return res.status(405).json({error:'Método não permitido'}); }
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return res.status(503).json({error:'Contador não configurado'});
  try {
    const response = await fetch(url, {method:'POST', headers:{Authorization:`Bearer ${token}`, 'Content-Type':'application/json'}, body:JSON.stringify([req.method === 'POST' ? 'INCR' : 'GET','minas-seguras:visitas:v1'])});
    if (!response.ok) throw new Error('Redis indisponível');
    const data = await response.json();
    if (data.error) throw new Error(data.error);
    const total = Number(data.result ?? 0);
    if (!Number.isSafeInteger(total) || total < 0) throw new Error('Total inválido');
    return res.status(200).json({total});
  } catch { return res.status(503).json({error:'Contador temporariamente indisponível'}); }
};
