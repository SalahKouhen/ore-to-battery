import{spawn}from'child_process';import fs from'fs';
/* the test folder as an address, on the laptop and on the Mac */
export const TEST=new URL('../',import.meta.url).href;
export async function open(url,w=1400,h=860,port=9333,mobile=false){const dir=(process.env.TEMP||'/tmp')+'/cdp'+port;const p=spawn(process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','--mute-audio',`--window-size=${w},${h}`,'about:blank'],{stdio:'ignore'});
let t;for(let i=0;i<60&&!t;i++){await new Promise(r=>setTimeout(r,250));try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const P={},errs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){P[d.id](d);delete P[d.id]}else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text)};
const send=(method,params={})=>new Promise(r=>{P[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});
const wait=ms=>new Promise(r=>setTimeout(r,ms));await send('Page.navigate',{url});await wait(2500);
return{send,errs,wait,ev:async e=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});if(r.result.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description);return r.result.result.value},
shot:async f=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(f,Buffer.from(r.result.data,'base64'))},
click:async(x,y)=>{for(const type of['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})},
drag:async(x,y,X,Y)=>{await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});for(let i=1;i<=8;i++)await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:x+(X-x)*i/8,y:y+(Y-y)*i/8,button:'left',buttons:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:X,y:Y,button:'left',clickCount:1})},
close:async()=>{try{await send('Browser.close')}catch{}p.kill()}}}
