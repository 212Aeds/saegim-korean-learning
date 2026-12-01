const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript'),vm=require('node:vm');
function fixture(){
 const slots=[];let cursor=0,options,resolve;
 const hooks={useState(initial){const i=cursor++;if(!(i in slots))slots[i]=initial;return [slots[i],v=>slots[i]=v];},useRef(initial){const i=cursor++;return slots[i]??(slots[i]={current:initial});},useEffect(){}};
 const exports={};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync('apps/web/app/ui/server-speech-practice.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,{exports,require:id=>id==='react'?hooks:id==='react/jsx-runtime'?require(id):id==='./speech'?{playElevenLabsKorean:(_text,_voice,_pace,o)=>{options=o;return new Promise(r=>resolve=r);},stopKoreanPlayback(){}}:{}});
 const nodes=n=>!n||typeof n!=='object'?[]:[n,...[n.props?.children].flat(Infinity).flatMap(nodes)];
 const render=()=>{cursor=0;return nodes(exports.ServerSpeechPractice({korean:'가'}));};
 const button=label=>render().find(n=>n.type==='button'&&[n.props.children].flat(Infinity).includes(label)).props;
 return {button,status:()=>render().find(n=>n.props?.role==='status').props.children,start:()=>options.onPlaybackStart(),finish:()=>resolve({played:true})};
}
test('speech practice separates preparation from actual playback and ignores a canceled start callback',async()=>{
 const f=fixture();const pending=f.button('Listen').onClick();
 assert.match(f.status(),/Preparing/);assert.ok(f.button('Preparing audio…').disabled);
 f.start();assert.match(f.status(),/Playing Korean/);assert.ok(f.button('Playing Korean…').disabled);
 f.button('Stop audio').onClick();const canceled=f.status();f.start();assert.equal(f.status(),canceled);
 f.finish();await pending;assert.equal(f.status(),canceled);
});
