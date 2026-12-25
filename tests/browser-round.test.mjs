import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

function setup() {
  const source=readFileSync(new URL('../docs/try-it.html',import.meta.url),'utf8');
  const script=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  const elements=new Map(), listeners=new Map(), shapes=[];
  let now=0, pending=null, seed=12345;
  const math=Object.create(Math);
  math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
  function makeElement(){
    return {textContent:'',disabled:false,events:{},getBoundingClientRect:()=>({left:0,top:0,width:840,height:600}),getContext:()=>context,focus(){},setPointerCapture(){},
      addEventListener(name,fn){this.events[name]=fn;}};
  }
  const context=new Proxy({ellipse(x,y,rx,ry){shapes.push({x,y,rx,ry});},fillRect(){shapes.length=0;}},{get(t,k){return t[k]??(()=>{});}});
  function $(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id);}
  vm.runInNewContext(script,{document:{getElementById:$,addEventListener:(name,fn)=>listeners.set(name,fn)},Math:math,performance:{now:()=>now},requestAnimationFrame:fn=>{pending=fn;return 1;},cancelAnimationFrame:()=>pending=null});
  function frame(n){for(let i=0;i<n;i++){now+=25;const fn=pending;pending=null;fn?.(now);}}
  return {$:(id)=>$('play-'+id), frame, shapes};
}
function score(el){return Number(el.textContent);}
test('playable round catches butterflies, conserves points, pauses, finishes and restarts',()=>{
  const {$,frame,shapes}=setup();
  $('start').onclick();
  $('field').events.keydown({key:' ',preventDefault(){}});
  for(let i=0;i<300;i++){
    frame(1);
    const wing=shapes.find(p=>p.ry===8);
    if(wing)$('field').events.pointermove({pointerType:'mouse',clientX:wing.x,clientY:wing.y});
  }
  assert(score($('you'))>0,'player can catch a butterfly using input');
  $('pause').onclick();const time=score($('time'));frame(120);assert.equal(score($('time')),time);
  $('pause').onclick(); frame(3000);
  assert.match($('status').textContent,/Round complete/);
  assert(score($('cpu'))>0,'computer can catch butterflies');
  assert.equal(score($('you'))+score($('cpu'))+score($('left')),31);
  $('start').onclick();assert.equal(score($('you')),0);assert.equal(score($('cpu')),0);assert.equal(score($('left')),31);
});

test('early butterflies have a high-contrast halo while point totals and timing remain unchanged',()=>{
  const {$,frame,shapes}=setup();
  $('start').onclick();
  frame(30);
  assert.ok(shapes.some(p=>p.rx===24&&p.ry===24),'early launch has a halo larger than the butterfly');
  assert.ok(shapes.some(p=>p.ry===8),'original butterfly geometry remains');
  assert.equal(score($('left')),31-score($('you'))-score($('cpu')));
  frame(400);
  assert.ok(shapes.some(p=>p.ry===8),'round is still showing butterflies');
  assert.ok(!shapes.some(p=>p.rx===24&&p.ry===24),'early marker disappears after ten seconds');
});
