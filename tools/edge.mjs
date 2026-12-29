import { spawn } from "node:child_process"; import { writeFileSync } from "node:fs"; import { tmpdir } from "node:os";
const S = tmpdir().replaceAll("\\", "/");
// Opens Edge without a window, to take pictures of pages
const wait=ms=>new Promise(r=>setTimeout(r,ms));
export async function open(port,extra=[]){
 const b=spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",["--headless=new","--no-first-run","--hide-scrollbars","--use-angle=d3d11","--ignore-gpu-blocklist",`--remote-debugging-port=${port}`,`--user-data-dir=${S}/edge${port}`,...extra,"about:blank"],{stdio:"ignore"});
 let t;for(let i=0;i<60&&!t;i++){await wait(250);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==="page")}catch{}}
 const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w={},errs=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){w[d.id]?.(d);return}if(d.method==="Runtime.exceptionThrown")errs.push("EXC "+(d.params.exceptionDetails.exception?.description??d.params.exceptionDetails.text));if(d.method==="Log.entryAdded"&&["error","warning"].includes(d.params.entry.level))errs.push(d.params.entry.text+" "+(d.params.entry.url??""));if(d.method==="Runtime.consoleAPICalled"&&["error","warning"].includes(d.params.type))errs.push(d.params.args.map(a=>a.value??a.description).join(" ").slice(0,1500))};
 const c=(method,params={})=>new Promise(r=>{w[++id]=r;ws.send(JSON.stringify({id,method,params}))});
 const ev=async e=>{const r=(await c("Runtime.evaluate",{expression:e,awaitPromise:true,returnByValue:true})).result;return r.exceptionDetails?"ERR "+r.exceptionDetails.exception?.description:r.result.value};
 for(const d of["Page","Runtime","Log"])await c(d+".enable");
 return{c,ev,errs,size:(x,y,m=false)=>c("Emulation.setDeviceMetricsOverride",{width:x,height:y,deviceScaleFactor:1,mobile:m}),go:async(u,ms=2500)=>{await c("Page.navigate",{url:u});await wait(ms)},
 shot:async n=>{const r=await c("Page.captureScreenshot",{format:"jpeg",quality:82});writeFileSync(`${S}/${n}.jpg`,Buffer.from(r.result.data,"base64"))},
 ready:()=>ev(`new Promise(r=>{const t=performance.now(),f=()=>document.documentElement.classList.contains("ready")||document.documentElement.classList.contains("lite")||performance.now()-t>25000?r([document.documentElement.className,Math.round(performance.now()-t)]):setTimeout(f,100);f()})`),
 to:async(id,ms=2600)=>{await ev(`(()=>{lenis?.stop();lenis?.start();const s=stops.find(q=>q.id==="${id}".split(":")[0]);const f=Number("${id}".split(":")[1]??0);lenis?lenis.scrollTo(s.top+(s.end-s.top)*f,{immediate:true,force:true}):scrollTo(0,s.top+(s.end-s.top)*f)})()`);await wait(ms)},
 close:async()=>{await Promise.race([c("Browser.close"),wait(800)]);b.kill()}};
}
