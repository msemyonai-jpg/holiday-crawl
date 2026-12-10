// usage: node run.js                      -> renders the BAKED block in index.html
//        node run.js '{"P":"1,2,3,4,...","T1":"..."}' 'HH:MM'  -> renders those sample strings instead
const els={};global.document={getElementById:id=>els[id]||(els[id]={innerHTML:'',textContent:''})};
let h=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8');
if(process.argv[2]){const d=JSON.parse(process.argv[2]);d.at=process.argv[3]||'TEST';h=h.replace(/\/\*BAKED\*\/[\s\S]*?\/\*END\*\//,()=>'/*BAKED*/'+JSON.stringify(Object.assign({at:'',P:'',PAR:'',G1:'',G2:'',T1:'',T2:'',T3:'',T4:''},d))+'/*END*/')}
eval(h.match(/<script>\r?\n(\{[\s\S]*\})\r?\n<\/script>/)[1]);
const t=x=>x.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
console.log(t(els.board.innerHTML));console.log(t(els.odds.innerHTML));console.log(t(els.chips.innerHTML));console.log(t(els.bd.innerHTML));console.log(els.st.textContent);
