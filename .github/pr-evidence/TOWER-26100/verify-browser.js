async (page) => {
 await page.goto('http://127.0.0.1:8761');
 await page.setViewportSize({width:1360,height:1120});
 const results=[];
 for (const reverse of [false,true]) {
  if(reverse) await page.getByRole('button',{name:'交换 CSS 顺序',exact:true}).click();
  for (const [theme,label,file] of [['','默认主题','01-default'],['light','浅色','02-light'],['dark','暗色','03-dark']]) {
   await page.getByRole('button',{name:label,exact:true}).click();
   const actual=await page.evaluate(()=>{
    const fills=id=>Array.from(document.querySelectorAll('#'+id+' svg')).map(svg=>getComputedStyle(svg.querySelector('path')).fill);
    return {theme:document.documentElement.dataset.theme||'', order:document.getElementById('status').textContent,root:['primary','tertiary'].map(l=>getComputedStyle(document.documentElement).getPropertyValue('--icon-neutral-legacy-'+l).trim()),host:fills('host'),a:fills('island-a'),b:fills('island-b'),portalA:fills('portal-a'),portalB:fills('portal-b')};
   });
   const host=['rgb(9, 29, 49)','rgb(19, 39, 59)'];
   const a=theme==='dark'?['rgb(211, 222, 235)','rgb(168, 184, 205)']:['rgb(6, 16, 31)','rgba(62, 70, 82, 0.6)'];
   const same=(x,y)=>JSON.stringify(x).replace(/\s/g,'')===JSON.stringify(y).replace(/\s/g,'');
   for(const key of ['root','host','b','portalB']) if(!same(actual[key],host))throw Error('leak: '+key+JSON.stringify(actual));
   for(const key of ['a','portalA']) if(!same(actual[key],a))throw Error('wrong theme: '+key+JSON.stringify(actual));
   results.push(actual);
   if(!reverse)await page.screenshot({path:'output/playwright/TOWER-26100/'+file+'.png',scale:'css'});
   if(reverse&&theme==='dark')await page.screenshot({path:'output/playwright/TOWER-26100/04-dark-reverse.png',scale:'css'});
  }
 }
 await page.getByRole('button',{name:'切换局部主题',exact:true}).click();
 const local=await page.locator('#local svg').evaluateAll(nodes=>nodes.map(svg=>getComputedStyle(svg.querySelector('path')).fill));
 if(JSON.stringify(local)!==JSON.stringify(['rgb(211, 222, 235)','rgb(168, 184, 205)']))throw Error('local theme: '+JSON.stringify(local));
 await page.screenshot({path:'output/playwright/TOWER-26100/05-local-dark.png',scale:'css'});
 return {results,local};
}