async page => {
 await page.setViewportSize({width:1360,height:900});
 const results=[];
 for (const [label,file] of [['Default','00-default'],['Light','01-light'],['Dark','02-dark'],['Light','03-light-restored']]) {
  await page.getByRole('button',{name:label,exact:true}).click();
  const actual=await page.evaluate(()=>{
   const read=node=>{const s=getComputedStyle(node);return [s.backgroundColor,s.color]};
   return {theme:document.documentElement.dataset.theme||'',host:read(document.querySelector('.host .ant-message-notice-content')),messages:[...document.querySelectorAll('#message-popup .ant-message-notice-content')].map(read),icons:[...document.querySelectorAll('#message-popup .anticon')].map(n=>getComputedStyle(n).color),bodyContainer:document.getElementById('message-popup').parentElement===document.body};
  });
  const expected=label==='Dark'?['rgb(24, 34, 48)','rgb(247, 250, 255)']:['rgb(255, 255, 255)','rgb(0, 18, 46)'];
  if(actual.messages.length!==3||!actual.bodyContainer)throw Error('Message mount mismatch: '+JSON.stringify(actual));
  if(actual.messages.some(colors=>JSON.stringify(colors)!==JSON.stringify(expected)))throw Error('Message colors mismatch: '+JSON.stringify(actual));
  if(JSON.stringify(actual.host)!==JSON.stringify(['rgb(255, 255, 255)','rgb(0, 18, 46)']))throw Error('Host colors changed');
  if(results.length&&JSON.stringify(actual.icons)!==JSON.stringify(results[0].icons))throw Error('Status icon colors changed');
  results.push(actual);
  await page.screenshot({path:'output/playwright/message-theme/'+file+'.png',scale:'css'});
 }
 return {results};
}