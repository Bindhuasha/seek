const https = require('https');

https.get('https://seek-lac.vercel.app/', (res) => {
  let html = '';
  res.on('data', d => html += d);
  res.on('end', () => {
    const match = html.match(/src="(\/assets\/index-[^"]+\.js)"/);
    if (!match) return console.log('NO JS BUNDLE FOUND');
    
    https.get('https://seek-lac.vercel.app' + match[1], (res2) => {
      let js = '';
      res2.on('data', d => js += d);
      res2.on('end', () => {
        const urlMatch = js.match(/(https?:\/\/[^\"]+|seek-a7ir\.onrender\.com[^\"]*)\/api\/auth\/sync/);
        console.log('EXACT URL IN BUNDLE:', urlMatch ? urlMatch[0] : 'NOT FOUND');
      });
    });
  });
});
