import{open}from'./cdp.mjs';const k=process.argv[2],p=9340+ +k;const b=await open('file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/test/q'+k+'.html',1300,900,p);let t='';for(let i=0;i<300;i++){await b.wait(1000);t=await b.ev('document.title');if(/PASSED|rror|FAIL/i.test(t))break}
console.log('q'+k,t.slice(0,1500),b.errs.slice(0,3));await b.close();
