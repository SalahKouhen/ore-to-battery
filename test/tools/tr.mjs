import{open}from'./cdp.mjs';const[,,SP,w,h,tag,from,to]=process.argv;const b=await open('file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/test/trips.html',+w,+h,9400+ +from);
await b.wait(500);
for(let i=+from;i<+to;i++){await b.ev(`T.open(${i})`);await b.wait(300);if(i===+from)await b.shot(`${SP}/${tag}${i}a.png`);await b.ev(`document.getElementById('gshow').click()`);await b.wait(3000);await b.shot(`${SP}/${tag}${i}b.png`);if(await b.ev(`!!document.getElementById('gphoto')`)){await b.ev(`document.getElementById('gphoto').click()`);await b.wait(400);await b.shot(`${SP}/${tag}${i}c.png`)}console.log(tag,i,await b.ev(`T.st()`));}
console.log(b.errs);await b.close();
