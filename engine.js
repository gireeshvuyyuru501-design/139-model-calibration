// Model Calibration — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==2 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(a>100||![0,1].includes(b))throw Error('Invalid prediction');
  let i=Math.min(9,Math.floor(a/10)),v=s[i]??=[0,0,0,0];
  v[0]++;
  v[1]+=a;
  v[2]+=100*b;
  v[3]+=(a/100-b)**2;
  return [v[0],v[3]/v[0],Math.abs(v[1]-v[2])/v[0]]
}
if(typeof module!=='undefined')module.exports=score
