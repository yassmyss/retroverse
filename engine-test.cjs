const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const {createCanvas}=require('@napi-rs/canvas');
const source=fs.readFileSync(__dirname+'/games.js','utf8');
const sandbox={console,Math}; vm.createContext(sandbox); vm.runInContext(source,sandbox);
const games=vm.runInContext('GAMES',sandbox);
const gallery=createCanvas(960,1080),gc=gallery.getContext('2d');
const results=[];
for(let i=0;i<games.length;i++){
 const def=games[i],game=def.create(),c=createCanvas(960,540),ctx=c.getContext('2d');
 game.draw(ctx);gc.drawImage(c,i%2*480,Math.floor(i/2)*270,480,270);
 for(let t=0;t<3600&&!game.done;t++){game.update(1/60,{a:true,b:t%300<60,left:t%240<80,right:t%240>=120&&t%240<200,up:t%400<120,down:t%400>350});if(t%120===0)game.draw(ctx);assert(Number.isFinite(game.score),def.id)}
 game.draw(ctx);results.push([def.title,game.score,game.done]);
}
fs.writeFileSync(require('node:path').join(require('node:os').tmpdir(),'retroverse-game-screens.png'),gallery.toBuffer('image/png'));
const get=id=>games.find(g=>g.id===id).create();
let g=get('rift');g.kills=30;g.update(.016,{});assert(g.done&&g.win);
g=get('orbit');g.kills=18;g.update(.016,{});assert(g.done&&g.win);
g=get('forge');g.cores.forEach(o=>o.got=true);g.p.x=480;g.p.y=80;g.update(.016,{});assert(g.done&&g.win);
g=get('wave');g.blocks.forEach(b=>b.dead=true);g.active=true;g.update(.016,{});assert(g.done&&g.win);
g=get('circuit');let Q=[[1,1]],V=new Set(['1,1']);while(Q.length){let[x,y]=Q.shift();for(let[dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let X=x+dx,Y=y+dy,k=X+','+Y;if(g.map[Y]?.[X]&&g.map[Y][X]!=='#'&&!V.has(k)){V.add(k);Q.push([X,Y])}}}assert.equal(V.size,g.total,'all maze cells reachable');g.map.forEach(r=>r.forEach((v,i)=>{if(v==='.')r[i]=' '}));g.update(.016,{});assert(g.done&&g.win);
g=get('hypersonic');g.d=3000;g.update(.016,{});assert(g.done&&g.win);
g=get('iron');g.wins=1;g.e.hp=0;g.update(.016,{});assert(g.done&&g.win);
g=get('edge');g.round=2;g.e.hp=0;g.update(.016,{});assert(g.done&&g.win);
console.log('PASS: 8 game engines, render, 60-second synthetic input, victory states, connected maze.');console.table(results);
