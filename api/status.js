export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { mid, orderid } = req.query;

  if (!mid || !orderid) {
    return res.status(400).json({ STATUS: 'MISSING_PARAMS' });
  }

  const jsonData = JSON.stringify({ MID: mid, ORDERID: orderid });
  const paytmUrl = 'https://securegw.paytm.in/merchant-status/getTxnStatus?JsonData=' + encodeURIComponent(jsonData);

  try {
    const response = await fetch(paytmUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'en-IN,en;q=0.9',
        'Referer': 'https://business.paytm.com/',
        'Origin': 'https://business.paytm.com'
      }
    });

    const text = await response.text();
    res.setHeader('Content-Type', 'application/json');
    return res.status(response.status).send(text);
  } catch (err) {
    return res.status(500).json({ STATUS: 'ERROR', MSG: err.message });
  }
}
