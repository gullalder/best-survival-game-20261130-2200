export const SIZE=2400, DAY=150;
export function createWorld(){
 let seed=73129;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const nodes=[];for(let i=0;i<220;i++){const x=80+rand()*2240,y=80+rand()*2240;if(Math.hypot(x-1260,y-1070)<180||Math.hypot(x-1130,y-1260)<90)continue;nodes.push({x,y,type:i%7===0?'berry':i%4===0?'stone':'wood',amount:3+Math.floor(rand()*3),phase:rand()*6});}
 nodes.push({x:1090,y:1240,type:'wood',amount:6,phase:0},{x:1180,y:1300,type:'stone',amount:5,phase:1},{x:1040,y:1320,type:'berry',amount:4,phase:2});
 return {nodes,grass:Array.from({length:1700},()=>({x:rand()*SIZE,y:rand()*SIZE,r:rand()*6})),pond:{x:1260,y:1070},fires:[],shelters:[],wolves:[{x:1500,y:1350,hp:3,phase:0},{x:800,y:950,hp:3,phase:2}],particles:[]};
}
export const recipes=[{name:'Campfire',cost:{wood:4,stone:2},hint:'Warmth • cooking • protection'},{name:'Stone axe',cost:{wood:3,stone:3},hint:'Double gathering • stronger strikes'},{name:'Shelter',cost:{wood:8,stone:3},hint:'Rest • conserve food and water'}];
export function newRun(){return {world:createWorld(),x:1130,y:1260,hp:100,hunger:90,thirst:90,warmth:90,inv:{wood:0,stone:0,berries:3,raw:0,meal:0},time:32,day:1,gathered:0,kills:0,axe:false,cooldown:0,attack:0,hurt:0,mode:'title',message:'',messageTime:0};}
export function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
export function isNight(s){const t=s.time%DAY;return t>DAY*.63||t<DAY*.12}
export function nearest(s){let best=null,d=80;for(const n of s.world.nodes){const dd=distance(s,n);if(n.amount>0&&dd<d){best=n;d=dd;}}return best;}
