import assert from 'node:assert/strict';
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
const root=resolve('docs');
for(const name of readdirSync(root)){
 if(!/\.(html|css|mjs)$/.test(name))continue;
 const source=readFileSync(resolve(root,name),'utf8');
 assert.ok(!/libfile_|art_v2_|siwc_bypass|\.openai\/hosting/.test(source),`${name}: private metadata`);
 if(name.endsWith('.html'))for(const [,target] of source.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(?:https?:|#|data:|mailto:)/.test(target))continue;
  assert.ok(existsSync(resolve(root,target)),`${name}: missing ${target}`);
 }
 for(const [,target] of source.matchAll(/from\s+['"](\.\/[^'"]+)['"]/g))assert.ok(existsSync(resolve(dirname(resolve(root,name)),target)),`${name}: missing module ${target}`);
}
assert.ok(existsSync(resolve(root,'.nojekyll')));
console.log('GitHub Pages assets, relative paths and public-source checks passed.');
