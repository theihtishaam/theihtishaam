import test from 'node:test';
import assert from 'node:assert/strict';
import {projectGrid,projectCard,latestRepositories,latestRepositoryList,portfolioProjects} from './project-grid.mjs';
const repo=name=>({name,html_url:`https://github.com/theihtishaam/${name}`,description:'Public project'});
test('the grid includes every public repository, highlights the chosen projects and never collapses',()=>{
 const repos=[...Array.from({length:65},(_,i)=>repo(`future-${i}`)),repo('theihtishaam'),repo('exactwork-skills'),repo('Procure-guard-ai'),repo('agents-brain')];
 const grid=projectGrid(repos,'2026-11-13');
 assert.equal((grid.match(/<img /g)||[]).length,69);
 assert.equal((grid.match(/<tr>/g)||[]).length,35);
 for(const r of repos){
  const path = r.name.startsWith('future-') ? `assets/repos/${r.name}.svg` : `assets/covers/${r.name}.webp`;
  assert.ok(grid.includes(path), path);
 }
 assert.ok(grid.indexOf('agents-brain.webp')<grid.indexOf('Procure-guard-ai.webp'));
 assert.ok(grid.indexOf('exactwork-skills.webp')<grid.indexOf('Procure-guard-ai.webp'));
 assert.ok(grid.indexOf('Procure-guard-ai.webp')<grid.indexOf('future-0.svg'));
 assert.doesNotMatch(grid,/<details|<summary|show.more/i);
});
test('public metadata cannot inject markup or an unsafe repository link',()=>{
 const r={...repo('safe-repo'),description:'<script>alert("test")</script> & more'};
 assert.doesNotMatch(projectGrid([r],'2026-11-13'),/<script>/);
 assert.doesNotMatch(projectCard(r),/<script>/);
 assert.match(projectCard(r),/&lt;script&gt;/);
 assert.throws(()=>projectGrid([{...r,html_url:'javascript:alert(1)'}],'2026-11-13'));
 assert.throws(()=>projectGrid([{...r,name:'../outside'}],'2026-11-13'));
});
test('the latest list uses verified creation time independently of push date and featured rank',()=>{
 const older={...repo('agents-brain'),created_at:'2026-11-13T09:23:01Z',pushed_at:'2026-11-14T12:00:00Z'};
 const newer={...repo('new-repo'),created_at:'2026-11-13T11:03:18Z',pushed_at:'2026-11-13T11:03:18Z',description:'<script>test</script>'};
 const sameDay={...repo('third-repo'),createdAt:'2026-11-13T10:10:06Z'};
 const noDate={...repo('missing-date'),pushed_at:'2026-11-15T12:00:00Z'};
 const input=[older,noDate,newer,sameDay];
 assert.deepEqual(latestRepositories(input).map(r=>r.name),['new-repo','third-repo','agents-brain']);
 assert.deepEqual(latestRepositories(input,1),[newer]);
 assert.match(latestRepositoryList(input),/Created 2026-11-13/);
 assert.match(latestRepositoryList(input),/&lt;script&gt;/);
 assert.doesNotMatch(latestRepositoryList(input),/missing-date|★|<details/);
 assert.match(latestRepositoryList([noDate]),/dates are unavailable/);
});
test('repository cards display received stars only when positive',()=>{
 const grid=projectGrid([{...repo('zero-stars'),stargazers_count:0},{...repo('with-stars'),stargazers_count:3}],'2026-11-13');
 assert.doesNotMatch(grid,/★ 0/);
 assert.match(grid,/★ 3/);
});
test('the new project cards survive refresh and use their own published covers',()=>{
 const covers = {
  'ai-change-reviewer': 'docs/agent-review.png', Wondertrail: 'docs/screens/cover.png',
  'agent-autopsy': 'docs/hero1440.jpg', greyhaven: 'docs/opening.png',
  'skybreak-black-rain': 'docs/Kiosk.jpg', 'neon-reflex': 'docs/images/welcome.jpg'
 };
 const names = ['theihtishaam', 'GTA-6-Interactive-Map-and-Loot-Tracker', ...Object.keys(covers).reverse(), 'agents-brain'];
 const grid = projectGrid(names.map(repo), '2026-12-30');
 const cardNames = Array.from(grid.matchAll(/<h3><a href="https:\/\/github\.com\/theihtishaam\/([^"]+)"/g), match=>match[1]);
 assert.deepEqual(cardNames.slice(0,4), ['ai-change-reviewer','agents-brain','Wondertrail','GTA-6-Interactive-Map-and-Loot-Tracker']);
 assert.deepEqual(cardNames.sort(), names.sort());
 for(const [name, path] of Object.entries(covers)){
  assert.ok(grid.includes(`src="https://raw.githubusercontent.com/theihtishaam/${name}/main/${path}"`),name);
 }
});
test('a new contribution fork cannot displace an original project in the gallery or timeline',()=>{
 const names=['ai-change-reviewer','agents-brain','Wondertrail','exactwork-skills','omni-skills-forge'];
 const input=[{...repo('directory'),fork:true,created_at:'2026-12-31'}, {...repo('private'),private:true},
   ...[...names].reverse().map(name=>({...repo(name),created_at:'2026-12-15'}))];
 const visible=portfolioProjects(input);
 assert.deepEqual(visible.map(p=>p.name),names);
 assert.equal(input[0].name,'directory');
 assert.doesNotMatch(latestRepositoryList(visible),/directory|private/);
 const html=projectGrid(visible,'2026-12-30');
 assert.doesNotMatch(html,/\/directory"|\/private"/);
 for(const path of ['agent-review.html','retry-history.html','Wondertrail.html','#try-it-on-a-real-task','#ask-your-agent-to-make-a-skill']){
  assert.ok(html.includes(path),path);
 }
});
