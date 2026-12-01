const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript'),React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const compile=(m,p)=>m._compile(ts.transpileModule(fs.readFileSync(p,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText,p);
require.extensions['.ts']=compile;require.extensions['.tsx']=compile;
const {LessonPreview}=require('../apps/web/app/ui/lesson-preview.tsx');
const {lessons}=require('../apps/web/app/curriculum.ts');
test('lesson preview explains actual authored focus and prerequisites without awarding mastery',()=>{
 for(const lesson of lessons){
  const html=renderToStaticMarkup(React.createElement(LessonPreview,{lesson}));
  assert.match(html,/<details/);assert.doesNotMatch(html,/<details[^>]* open/);
  assert.ok(html.includes('What you’ll practice'));
  assert.ok(html.includes(lesson.briefing?'Where you can use it':'Practice focus'));
  for(const id of lesson.prerequisiteLessonIds??[]){const prior=lessons.find(l=>l.id===id);if(prior)assert.ok(html.includes(prior.title.replace(/&/g,'&amp;')),`${lesson.id}: ${id}`);}
  assert.doesNotMatch(html,/You have mastered|You can now/);
 }
 const first=renderToStaticMarkup(React.createElement(LessonPreview,{lesson:lessons[0]}));
 assert.match(first,/No earlier lessons required/);
});
