// Strategy: bid one point above the order's cost when that bid is valid; otherwise pass.
const fs=require('fs'),I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=fs.readdirSync(I)[0];
const lines=fs.readFileSync(I+'/'+name,'utf8').split('\n');
const n=+lines[0];
const ans=[];
for(let i=1;i<=n;i++){
  const [,size,ceiling,capacity]=lines[i].split(' ').map(Number);
  const bid=3*size+1;
  ans.push(bid<=ceiling&&size<=capacity?bid:'pass');
}
fs.writeFileSync(O+'/'+name.slice(0,-2)+'out',ans.join('\n')+'\n');
