import {xml} from './profile-metrics.mjs';

// The display order is editorial. Unlisted repositories use public GitHub metadata.
const projects = new Map([
  ['agents-brain', {
    title: 'Agent Shadow Brain', coverAlt: 'A luminous glass brain representing shared project memory', subject: ['Shared', 'memory'], color: '#b1dacf', icon: 'memory',
    description: 'Save a decision and its source in one coding agent. Pick up the task in another, or check which previous attempt passed before retrying a fix.',
    links: [['Watch a handoff', 'https://raw.githubusercontent.com/theihtishaam/agents-brain/v7.25.0/docs/assets/7.25.0-agent-traffic.gif'], ['Download retry report (preview)', 'https://github.com/theihtishaam/agents-brain/releases/download/v7.29.0-rc.2/retry-history.html']]
  }],
  ['ai-change-reviewer', {
    title: 'AI Change Reviewer', coverPath: 'docs/agent-review.png', coverAlt: 'Pending decisions on a retry limit and a debug log, each with a separate agent recommendation', subject: ['Code', 'review'], color: '#94dcbd', icon: 'check',
    description: 'Keep a payment fix, reject a debug log in the same file and test just the edits you chose. Compare suggestions from coding assistants before you decide.',
    links: [['Download review demo (preview)', 'https://github.com/theihtishaam/ai-change-reviewer/releases/download/v1.3.0-rc.2/agent-review.html'], ['Install from npm', 'https://www.npmjs.com/package/@theihtisham/ai-change-reviewer']]
  }],
  ['Wondertrail', {
    title: 'Wondertrail', coverPath: 'docs/screens/cover.png', coverAlt: 'Wondertrail’s fox, handwriting practice, Number Rally and a pizza fraction puzzle', subject: ['Offline', 'learning'], color: '#ffcc73', icon: 'map',
    description: 'Steer through the right number gate, trace letters or spell picture words. Share one device and play offline without ads, accounts or tracking.',
    links: [['Download browser game', 'https://github.com/theihtishaam/Wondertrail/releases/download/v4.2.0/Wondertrail.html'], ['Android preview', 'https://github.com/theihtishaam/Wondertrail/releases/tag/v4.2.0'], ['Screenshots', 'https://github.com/theihtishaam/Wondertrail/blob/main/docs/Gallery.md']]
  }],
  ['Procure-guard-ai', {
    title: 'ProcureGuard AI', coverAlt: 'Best Use of AI/ML API award beside the ProcureGuard project cover', subject: ['Vendor', 'review'], color: '#ffb863', icon: 'award',
    description: 'Eight agents check a vendor submission before a person signs off. Team Purrwolf won Best Use of AI/ML API at the Band of Agents Hackathon.',
    links: [['Watch demo', 'https://youtu.be/KhKxOJJEYho'], ['See award', 'https://www.linkedin.com/posts/lablab-ai_meet-the-ai-that-can-veto-its-own-approval-activity-7487495363164233728-iQSx']]
  }],
  ['exactwork-skills', {
    title: 'Exactwork Skills', coverAlt: 'ExactWork’s sequence from understanding the task to verifying the result', subject: ['Agent', 'workflows'], color: '#c9bfea', icon: 'check',
    description: 'Follow an export bug from the first failing example to a verified fix. Six portable skills help coding agents check evidence and hand off unfinished work.',
    links: [['Try the export task', 'https://github.com/theihtishaam/exactwork-skills#try-it-on-a-real-task'], ['Setup', 'https://github.com/theihtishaam/exactwork-skills#start-here']]
  }],
  ['GTA-6-Interactive-Map-and-Loot-Tracker', {
    title: 'GTA 6 Loot Map', coverAlt: 'GTA 6 Loot Map cover showing two travelers at a Leonida marina', subject: ['Leonida', 'field atlas'], color: '#ff9b80', icon: 'map',
    description: 'Choose a mission, plan a route across Leonida, and keep an offline field journal of loot and collectibles.',
    links: [['View map', 'https://raw.githubusercontent.com/theihtishaam/GTA-6-Interactive-Map-and-Loot-Tracker/v0.1.3/docs/quickstart/reward-map.webp'], ['Player guide', 'https://github.com/theihtishaam/GTA-6-Interactive-Map-and-Loot-Tracker#readme']]
  }],
  ['omni-skills-forge', {
    title: 'Omni Skills Forge', coverAlt: 'A library of Markdown guides arranged as a color-coded catalog', subject: ['Skill', 'library'], color: '#9dccf3', icon: 'catalog',
    description: 'Combine form handling and accessibility guidance into one checkout review skill. Search 50,000+ Markdown files and export a reusable SKILL.md.',
    links: [['Dashboard walkthrough', 'https://github.com/theihtishaam/omni-skills-forge#open-it-in-your-project'], ['Build a skill', 'https://github.com/theihtishaam/omni-skills-forge#ask-your-agent-to-make-a-skill']]
  }],
  ['CiviTwin', {
    title: 'CivicTwin Δ', coverAlt: 'Two model buildings represent a baseline and a changed tax scenario', subject: ['Tax', 'scenarios'], color: '#f2d382', icon: 'ledger',
    description: 'Change an assumption in a tax scenario, then trace the rules, evidence, and results in this enterprise planning prototype.',
    links: [['Read the case study', './docs/projects/civic-twin.md']]
  }],
  ['agent-autopsy', {
    title: 'Agent Autopsy', coverPath: 'docs/hero1440.jpg', coverAlt: 'An incident in Frankfurt and two release decisions', subject: ['Release', 'decisions'], color: '#98d7f9', icon: 'ledger',
    description: 'A build passes 200 tests, but Frankfurt receives Dubai’s results. Trace the mistake in Sentry and decide whether to ship.',
    links: [['Try the investigation', 'https://agent-autopsy.ababiltechnology.com/#play'], ['Watch the demo', 'https://youtu.be/7qC7wkNA8xA']]
  }],
  ['greyhaven', {
    title: 'Greyhaven Radio', coverPath: 'docs/opening.png', coverAlt: 'Four possible stations on the Greyhaven chart', subject: ['Radio', 'mystery'], color: '#b2c6f6', icon: 'map',
    description: 'Three knocks come through a cable the rescue captain is about to cut. Follow the sounds or captions to find the missing lineman.',
    links: [['Play in the browser', 'https://greyhaven.ababiltechnology.com/']]
  }],
  ['skybreak-black-rain', {
    title: 'Skybreak · Black Rain', coverPath: 'docs/Kiosk.jpg', coverAlt: 'A gunship protecting Platform 09 in Black Rain', subject: ['Missile', 'defence'], color: '#e3a486', icon: 'award',
    description: 'Protect an offshore rig for 55 seconds. Race the local leader and replay the closest interception for spectators on a second screen.',
    links: [['Play the booth game', 'https://theihtishaam.github.io/skybreak-black-rain/#booth'], ['Watch the demo', 'https://youtu.be/f_Kmg52i2l8']]
  }],
  ['neon-reflex', {
    title: 'Neon Reflex', coverPath: 'docs/images/welcome.jpg', coverAlt: 'Neon Reflex arcade course and six-ring duel', subject: ['Arcade', 'duels'], color: '#a8efdf', icon: 'ledger',
    description: 'Race through 36 rings, replay the moment the lead changed and challenge the next player to beat those six rings.',
    links: [['Play Neon Reflex', 'https://neon-reflex.ababiltechnology.com/'], ['Watch the demo', 'https://youtu.be/nLoxdANhb78']]
  }],
  ['theihtishaam', {
    title: 'GitHub Profile', coverAlt: 'The source repository that builds this project gallery', subject: ['Portfolio', 'source'], color: '#b9cfe2', icon: 'portfolio',
    description: 'The source for this gallery, including the repository index and the scripts that verify package downloads.'
  }]
]);

const rank = new Map(['ai-change-reviewer', 'agents-brain', 'Wondertrail', 'exactwork-skills', 'omni-skills-forge', 'Procure-guard-ai', 'GTA-6-Interactive-Map-and-Loot-Tracker', 'CiviTwin'].map((name, index) => [name, index]));
rank.set('theihtishaam', Infinity);
export const projectOrder = (a, b) =>
  (rank.get(a.name) ?? 100) - (rank.get(b.name) ?? 100) ||
  (b.pushed_at || b.pushedAt || '').localeCompare(a.pushed_at || a.pushedAt || '') ||
  a.name.localeCompare(b.name);

// Directory forks support contributions. Keep them out of the portfolio and its timeline.
export function portfolioProjects(repositories) {
  return repositories.filter(repo => !repo.fork && !repo.private).sort(projectOrder);
}

function publicRepoUrl(repo) {
  const url = repo.html_url || repo.url;
  if (!/^[\w.-]+$/.test(repo.name) || !/^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(url || '')) {
    throw Error('Unexpected public repository name or URL');
  }
  return url;
}

const createdTime = repo => Date.parse(repo.created_at ?? repo.createdAt);
export function latestRepositories(repositories, limit = 3) {
  return [...repositories].filter(repo => Number.isFinite(createdTime(repo)))
    .sort((a, b) => createdTime(b) - createdTime(a) || a.name.localeCompare(b.name)).slice(0, limit);
}

// Each project has a small diagram of the workflow the visitor can explore.
const artwork = {
  memory: '<path d="M12 38 60 12l49 26-49 25zM12 56l48 25 49-25M12 74l48 25 49-25"/><path d="M61 65v37l30 16h31" stroke-dasharray="3 5"/><circle cx="125" cy="118" r="4"/>',
  award: '<path d="M12 24h23l24 35h30m-77 34h23l24-34m-47-1h47"/><circle cx="10" cy="24" r="5"/><circle cx="10" cy="58" r="5"/><circle cx="10" cy="93" r="5"/><path d="m100 35 24 10v19c0 12-11 22-24 30-12-8-23-18-23-30V45z"/><path d="m89 60 9 9 15-18"/>',
  check: '<path d="M13 17h94v79H13zM25 35h8m10 0h42m-60 19h8m10 0h35m-53 18h8m10 0h23"/><circle cx="104" cy="92" r="18" fill="#182035"/><path d="m95 92 6 6 12-14"/>',
  map: '<path d="m7 27 35-12 39 15 40-14v80l-40 14-39-15-35 12zM42 18v75m39-62v76" opacity=".65"/><path d="m15 79 25-23 18 9 15-18 24 7 13-17" stroke-width="3"/><circle cx="15" cy="79" r="4"/><circle cx="110" cy="37" r="5"/>',
  catalog: '<path d="m12 40 49-25 49 25-49 25zM12 59l49 25 49-25M12 77l49 25 49-25"/><path d="m44 41 9-5m3 12 11-16m8 7 7 3"/>',
  ledger: '<path d="M18 17v89h112M20 84l26-33 22 18 42-48M20 84l26-14 24 13 41-20"/><circle cx="46" cy="51" r="4"/><circle cx="68" cy="69" r="4"/><circle cx="110" cy="21" r="5"/><path d="M110 25v78" stroke-dasharray="2 6"/>',
  portfolio: '<rect x="9" y="21" width="115" height="80" rx="4"/><path d="M10 40h113M23 31h6m7 0h6m9 21L34 68l17 14m30-30 17 16-17 14m-10-29-12 30"/>',
  source: '<path d="M8 38V25h39l12 11h64v64H8zM8 49h115m-75 9-13 12 13 11m39-23 13 12-13 11"/>'
};

export function projectCard(repo) {
  const info = projects.get(repo.name) ?? {};
  const title = info.title || repo.name;
  const subject = info.subject || (repo.fork ? ['Project', 'fork'] : ['Open', 'source']);
  const color = info.color || '#c6cfe7';
  const glyph = artwork[info.icon] || artwork.source;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="160" viewBox="0 0 520 160" role="img" aria-labelledby="title desc">
    <title id="title">${xml(title)}</title><desc id="desc">${xml(info.description || repo.description)}</desc>
    <defs><pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0v14" fill="none" stroke="#505a71" opacity=".35"/></pattern></defs>
    <rect width="520" height="160" fill="#182035"/>
    <path d="M324 0h196v160H294z" fill="url(#grid)"/>
    <path d="M25 24h24" stroke="${color}" stroke-width="3"/>
    <g fill="#f8f4ea" font-family="Arial,Helvetica,sans-serif" font-size="38" font-weight="600" letter-spacing="-1.6">
      <text x="24" y="74">${xml(subject[0])}</text><text x="24" y="119" fill="${color}">${xml(subject[1])}</text>
    </g>
    <g transform="translate(347 17)" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
  </svg>`;
}

export function latestRepositoryList(repositories) {
  const latest = latestRepositories(repositories);
  if (!latest.length) return 'Repository creation dates are unavailable.';
  const links = latest.map(repo => {
    const info = projects.get(repo.name);
    const date = new Date(createdTime(repo)).toISOString().slice(0, 10);
    return '<a title="' + xml('Created ' + date + ' · ' + (info?.description || repo.description || repo.name)) +
      '" href="' + xml(publicRepoUrl(repo)) + '">' + xml(info?.title || repo.name) + '</a>';
  });
  const alt = latest.map(repo => (projects.get(repo.name)?.title || repo.name) +
    ', created ' + new Date(createdTime(repo)).toISOString().slice(0, 10)).join('. ');
  return '<img src="./assets/recent-projects.svg" width="100%" alt="' + xml(alt) +
    '">\n\n' + links.join(' · ');
}

export function projectsTimeline(repositories) {
  const latest = latestRepositories(repositories);
  const height = 32 + 67 * latest.length;
  const rows = latest.map((repo, index) => {
    const y = 46 + index * 67;
    const title = projects.get(repo.name)?.title || repo.name;
    const shortTitle = title.length > 26 ? title.slice(0, 25) + '…' : title;
    const date = new Date(createdTime(repo)).toISOString().slice(0, 10);
    return '<g><circle cx="23" cy="' + (y - 7) + '" r="7" fill="' + ['#ed754c','#eab348','#5a8db6'][index] +
      '" stroke="#192f43" stroke-width="2"/><text x="44" y="' + y + '" font-size="19">' + date +
      '</text><text x="181" y="' + y + '" font-size="22" font-weight="700">' + xml(shortTitle) + '</text></g>';
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="' + height + '" viewBox="0 0 600 ' + height +
    '" role="img" aria-labelledby="t"><title id="t">Repository creation dates</title>' +
    '<rect width="600" height="' + height + '" fill="#f9ebd0"/><path d="M23 36v' +
    Math.max(0, (latest.length-1)*67) + '" stroke="#23445d" stroke-width="3"/><g fill="#182e43" font-family="Arial,sans-serif">' + rows.join('') + '</g></svg>';
}

export function projectGrid(repositories, date) {
  const cards = [...repositories].sort(projectOrder).map((repo, index) => {
    const url = xml(publicRepoUrl(repo));
    const info = projects.get(repo.name) || {};
    const name = info.title || repo.name;
    const stars = repo.stargazers_count ?? repo.stars;
    const starLabel = Number.isSafeInteger(stars) && stars > 0 ? ' · ★ ' + stars.toLocaleString('en-US') : '';
    const description = info.description || repo.description || 'Browse the files and project history on GitHub.';
    const links = (info.links || []).map(([label, href]) => '<a href="' + xml(href) + '">' + xml(label) + '</a>');
    const detail = [xml(repo.language || ''), ...links].filter(Boolean).join(' · ');
    const cover = info.coverPath
      ? 'https://raw.githubusercontent.com/theihtishaam/' + encodeURIComponent(repo.name) + '/main/' + info.coverPath
      : './assets/' + (info.coverAlt ? 'covers/' + encodeURIComponent(repo.name) + '.webp' : 'repos/' + encodeURIComponent(repo.name) + '.svg');
    const unpaired = index === repositories.length - 1 && index % 2 === 0;
    const cell = unpaired ? 'colspan="2"' : 'width="50%"';
    const thumbnail = unpaired ? 'align="left" width="32%" hspace="10"' : 'width="100%"';
    return '<td ' + cell + ' valign="top">\n<a title="' + xml(description) + '" href="' + url + '"><img ' + thumbnail + ' src="' + cover + '" alt="' + xml(info.coverAlt || name) + '"></a>\n<h3><a href="' + url + '">' +
      xml(name) + '</a>' + starLabel + '</h3>\n<p>' + xml(description) + '</p>' +
      (detail ? '\n<p><sub>' + detail + '</sub></p>' : '') + '\n</td>';
  });
  const rows = [];
  for (let i = 0; i < cards.length; i += 2) {
    rows.push('<tr>\n' + cards.slice(i, i + 2).join('\n') + '\n</tr>');
  }
  const gallery = rows.length ? '<table>\n' + rows.join('\n') + '\n</table>' : 'No public repositories yet.';
  return gallery + '\n\n' + cards.length + ' featured repositories · Updated ' + date.slice(0, 10) +
    ' · [Browse on GitHub](https://github.com/theihtishaam?tab=repositories) · [Project directory](./docs/PUBLIC_PROJECTS.md)\n';
}
