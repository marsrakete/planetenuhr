const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const playwright=require('playwright');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.woff2':'font/woff2'};

/** Supplies local app files to a browser without external service calls.
 * @param {import('playwright').Route} route Browser request. @returns {Promise<void>} Completed response.
 */
async function serve(route){
  const url=new URL(route.request().url());
  const file=path.resolve(root,'.'+url.pathname);
  if(url.origin!=='http://planetenuhr.test' || !file.startsWith(root+path.sep))return route.abort();
  try{await route.fulfill({body:await fs.readFile(file),contentType:types[path.extname(file)]||'application/octet-stream'});}
  catch(error){await route.fulfill({status:404,body:''});}
}

for(const engine of ['chromium','webkit']){
  test(engine+' renders nine lunar topics in three languages and supports accessible map selection',async()=>{
    const browser=await playwright[engine].launch();
    try{
      for(const lang of ['de','en','fr']){
        const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
        const errors=[];
        page.on('pageerror',error=>errors.push(error.message));
        await page.route('**/*',serve);
        await page.goto('http://planetenuhr.test/index.html?lang='+lang+'&topic=all');
        const card=page.locator('[data-help-key="sky_knowledge"]');
        await card.locator('svg.knowledge-drawing').waitFor({state:'attached'});
        const ids=await page.evaluate(()=>window.PLANETENUHR_LUNAR_TEXTS.map(entry=>entry.id));
        for(const id of ids){
          await page.evaluate(id=>{
            const card=document.querySelector('[data-help-key="sky_knowledge"]');
            for(let i=0;i<80 && card.dataset.knowledgeId!==id;i++)document.getElementById('knowledgeNext').click();
          },id);
          assert.equal(await card.getAttribute('data-knowledge-id'),id);
          const svg=card.locator('svg.knowledge-drawing');
          assert.ok(await svg.isVisible());
          assert.ok((await svg.getAttribute('aria-label')).length>30);
          assert.ok(await svg.evaluate(svg=>Array.from(svg.querySelectorAll('text')).every(text=>{
            const box=text.getBBox(),view=svg.viewBox.baseVal;
            return box.x>=view.x && box.y>=view.y && box.x+box.width<=view.width && box.y+box.height<=view.height;
          })),id+' '+lang+' labels fit inside the drawing');
          const legend=svg.locator('rect[data-lunar-point="2"]');
          if(await legend.count()){
            assert.equal(await svg.locator('[data-body="moon"]').count(),1);
            assert.ok(await svg.locator('[data-body="moon"] [data-mare]').count()>5);
            if(id==='moon-robot-sites'){
              assert.equal(await svg.locator('[data-body="moonFarSide"]').count(),1);
              assert.equal(await svg.locator('[data-body="moonFarSide"] [data-mare="Moscoviense"]').count(),1);
              assert.equal(await svg.locator('[data-body="moonFarSide"] [data-feature="South Pole-Aitken"]').count(),1);
            }
            await legend.press('Enter');
            assert.equal(await legend.getAttribute('aria-pressed'),'true');
            assert.equal(await svg.locator('circle[data-lunar-point="2"]').getAttribute('aria-pressed'),'true');
            const first=svg.locator('rect[data-lunar-point="1"]');
            await first.tap();
            await page.waitForFunction(() => document.querySelector('svg.knowledge-drawing rect[data-lunar-point="1"]').getAttribute('aria-pressed')==='true');
            assert.equal(await legend.getAttribute('aria-pressed'),'false');
          }
          assert.ok(await card.evaluate(node=>node.scrollWidth<=node.clientWidth+1));
        }
        assert.deepEqual(errors,[]);
        await page.close();
      }
    }finally{await browser.close();}
  });
}
