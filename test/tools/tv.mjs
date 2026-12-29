import{open}from'./cdp.mjs';const SP=process.argv[2];const ph=await open('http://localhost:8772/',390,800,9381,true),tv=await open('http://localhost:8772/tv',1600,900,9382);
const T=(b,s)=>b.ev(`document.getElementById('${s}').textContent`);await tv.wait(500);console.log('tv:',await T(tv,'gt'));
await ph.drag(100,400,300,400);await ph.wait(600);await tv.shot(SP+'/tv1.png');
await ph.ev(`document.getElementById('gshow').click()`);await ph.wait(1600);console.log('tv:',await T(tv,'gt'));await ph.ev(`document.getElementById('gphoto').click()`);await ph.wait(700);await tv.shot(SP+'/tv2.png');console.log('tv:',(await T(tv,'gt')).slice(0,60));
await ph.ev(`document.getElementById('gnext').click()`);await ph.wait(400);await ph.ev(`document.getElementById('gskip').click()`);await ph.wait(700);console.log('tv geo hidden:',await tv.ev(`document.getElementById('geo').hidden`),await T(tv,'say'));console.log(ph.errs,tv.errs);await ph.close();await tv.close();
