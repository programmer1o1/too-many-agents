# too-many-agents

Is your number even? 86 bots will vote on it. The committee is even, so it knows what to look for.

```bash
node cli.js 7
```

```text
Claude                     ODD  You're absolutely right to ask about 7!
Cursor                     ODD  Done! I also edited 46 files you didn't mention.
Dependabot                EVEN  Bumped 7 to 8 and checked that instead.
Devin                      ODD  Booted a VM, opened a browser and searched "is 7 even".
GitHub Actions            EVEN  All checks have passed.
Lovable                    ODD  I gave 7 a landing page with a purple gradient.
...

2 even, 79 odd, 5 abstained.
After careful review, 7 is odd.
```

There are no dependencies, API keys or actual AI calls. Every vote is a tiny function in [`agents/`](agents), and most of them are `n % 2`.

## The committee

<a href="https://github.com/claude"><img src="https://avatars.githubusercontent.com/u/81847?v=4&s=96" width="48" height="48" alt="Claude" title="Claude"></a>
<a href="https://github.com/codex"><img src="https://avatars.githubusercontent.com/u/267193182?v=4&s=96" width="48" height="48" alt="Codex" title="Codex"></a>
<a href="https://github.com/apps/copilot-swe-agent"><img src="https://avatars.githubusercontent.com/in/1143301?v=4&s=96" width="48" height="48" alt="GitHub Copilot" title="GitHub Copilot"></a>
<a href="https://github.com/cursoragent"><img src="https://avatars.githubusercontent.com/u/199161495?v=4&s=96" width="48" height="48" alt="Cursor" title="Cursor"></a>
<a href="https://github.com/apps/devin-ai-integration"><img src="https://avatars.githubusercontent.com/in/811515?v=4&s=96" width="48" height="48" alt="Devin" title="Devin"></a>
<a href="https://github.com/apps/gemini-code-assist"><img src="https://avatars.githubusercontent.com/in/956858?v=4&s=96" width="48" height="48" alt="Gemini Code Assist" title="Gemini Code Assist"></a>
<a href="https://github.com/apps/google-labs-jules"><img src="https://avatars.githubusercontent.com/in/842251?v=4&s=96" width="48" height="48" alt="Jules" title="Jules"></a>
<a href="https://github.com/apps/coderabbitai"><img src="https://avatars.githubusercontent.com/in/347564?v=4&s=96" width="48" height="48" alt="CodeRabbit" title="CodeRabbit"></a>
<a href="https://github.com/apps/lovable-dev"><img src="https://avatars.githubusercontent.com/in/818760?v=4&s=96" width="48" height="48" alt="Lovable" title="Lovable"></a>
<a href="https://github.com/openhands-agent"><img src="https://avatars.githubusercontent.com/u/175740463?v=4&s=96" width="48" height="48" alt="OpenHands" title="OpenHands"></a>
<a href="https://github.com/apps/amazon-q-developer"><img src="https://avatars.githubusercontent.com/in/1220912?v=4&s=96" width="48" height="48" alt="Amazon Q" title="Amazon Q"></a>
<a href="https://github.com/apps/windsurf-bot"><img src="https://avatars.githubusercontent.com/in/1066231?v=4&s=96" width="48" height="48" alt="Windsurf" title="Windsurf"></a>
<a href="https://github.com/apps/ellipsis-dev"><img src="https://avatars.githubusercontent.com/in/64358?v=4&s=96" width="48" height="48" alt="Ellipsis" title="Ellipsis"></a>
<a href="https://github.com/apps/greptile-apps"><img src="https://avatars.githubusercontent.com/in/867647?v=4&s=96" width="48" height="48" alt="Greptile" title="Greptile"></a>
<a href="https://github.com/apps/sourcery-ai"><img src="https://avatars.githubusercontent.com/in/48477?v=4&s=96" width="48" height="48" alt="Sourcery" title="Sourcery"></a>
<a href="https://github.com/apps/codegen-sh"><img src="https://avatars.githubusercontent.com/in/321279?v=4&s=96" width="48" height="48" alt="Codegen" title="Codegen"></a>
<a href="https://github.com/apps/factory-droid"><img src="https://avatars.githubusercontent.com/in/358017?v=4&s=96" width="48" height="48" alt="Factory Droid" title="Factory Droid"></a>
<a href="https://github.com/apps/kilo-code-bot"><img src="https://avatars.githubusercontent.com/in/2193792?v=4&s=96" width="48" height="48" alt="Kilo Code" title="Kilo Code"></a>
<a href="https://github.com/apps/roomote"><img src="https://avatars.githubusercontent.com/in/2924042?v=4&s=96" width="48" height="48" alt="Roomote" title="Roomote"></a>
<a href="https://github.com/replit-agent"><img src="https://avatars.githubusercontent.com/u/207944715?v=4&s=96" width="48" height="48" alt="Replit Agent" title="Replit Agent"></a>
<a href="https://github.com/qwencoder"><img src="https://avatars.githubusercontent.com/u/224605497?v=4&s=96" width="48" height="48" alt="Qwen Coder" title="Qwen Coder"></a>
<a href="https://github.com/apps/opencode-agent"><img src="https://avatars.githubusercontent.com/in/1549082?v=4&s=96" width="48" height="48" alt="OpenCode" title="OpenCode"></a>
<a href="https://github.com/apps/kiro-agent"><img src="https://avatars.githubusercontent.com/in/2331586?v=4&s=96" width="48" height="48" alt="Kiro" title="Kiro"></a>
<a href="https://github.com/apps/cubic-dev-ai"><img src="https://avatars.githubusercontent.com/in/1082092?v=4&s=96" width="48" height="48" alt="cubic" title="cubic"></a>
<a href="https://github.com/apps/seer-by-sentry"><img src="https://avatars.githubusercontent.com/in/801464?v=4&s=96" width="48" height="48" alt="Seer by Sentry" title="Seer by Sentry"></a>
<a href="https://github.com/apps/graphite-app"><img src="https://avatars.githubusercontent.com/in/158384?v=4&s=96" width="48" height="48" alt="Graphite" title="Graphite"></a>
<a href="https://github.com/apps/bolt-new-by-stackblitz"><img src="https://avatars.githubusercontent.com/in/182710?v=4&s=96" width="48" height="48" alt="Bolt" title="Bolt"></a>
<a href="https://github.com/apps/charliecreates"><img src="https://avatars.githubusercontent.com/in/1140780?v=4&s=96" width="48" height="48" alt="Charlie" title="Charlie"></a>
<a href="https://github.com/apps/tembo"><img src="https://avatars.githubusercontent.com/in/1223475?v=4&s=96" width="48" height="48" alt="Tembo" title="Tembo"></a>
<a href="https://github.com/apps/korbit-ai"><img src="https://avatars.githubusercontent.com/in/322216?v=4&s=96" width="48" height="48" alt="Korbit" title="Korbit"></a>
<a href="https://github.com/apps/bito-code-review"><img src="https://avatars.githubusercontent.com/in/1061978?v=4&s=96" width="48" height="48" alt="Bito" title="Bito"></a>
<a href="https://github.com/apps/pixeebot"><img src="https://avatars.githubusercontent.com/in/193111?v=4&s=96" width="48" height="48" alt="Pixee" title="Pixee"></a>
<a href="https://github.com/apps/mentatbot"><img src="https://avatars.githubusercontent.com/in/837875?v=4&s=96" width="48" height="48" alt="Mentat" title="Mentat"></a>
<a href="https://github.com/apps/sweep-nightly"><img src="https://avatars.githubusercontent.com/in/324098?v=4&s=96" width="48" height="48" alt="Sweep" title="Sweep"></a>
<a href="https://github.com/apps/vercel"><img src="https://avatars.githubusercontent.com/in/8329?v=4&s=96" width="48" height="48" alt="Vercel" title="Vercel"></a>
<a href="https://github.com/apps/qodo-code-review"><img src="https://avatars.githubusercontent.com/in/484649?v=4&s=96" width="48" height="48" alt="Qodo" title="Qodo"></a>
<a href="https://github.com/apps/gemini-cli"><img src="https://avatars.githubusercontent.com/in/1473539?v=4&s=96" width="48" height="48" alt="Gemini CLI" title="Gemini CLI"></a>
<a href="https://github.com/apps/atlassian-rovo"><img src="https://avatars.githubusercontent.com/in/871984?v=4&s=96" width="48" height="48" alt="Rovo" title="Rovo"></a>
<a href="https://github.com/apps/augmentcode"><img src="https://avatars.githubusercontent.com/in/1027498?v=4&s=96" width="48" height="48" alt="Augment Code" title="Augment Code"></a>
<a href="https://github.com/apps/trae-ai"><img src="https://avatars.githubusercontent.com/in/1095633?v=4&s=96" width="48" height="48" alt="Trae" title="Trae"></a>
<a href="https://github.com/apps/continue"><img src="https://avatars.githubusercontent.com/in/1916892?v=4&s=96" width="48" height="48" alt="Continue" title="Continue"></a>
<a href="https://github.com/apps/capy-ai"><img src="https://avatars.githubusercontent.com/in/1915919?v=4&s=96" width="48" height="48" alt="Capy" title="Capy"></a>
<a href="https://github.com/apps/manus-connector"><img src="https://avatars.githubusercontent.com/in/1869309?v=4&s=96" width="48" height="48" alt="Manus" title="Manus"></a>
<a href="https://github.com/apps/linear-code"><img src="https://avatars.githubusercontent.com/in/1658531?v=4&s=96" width="48" height="48" alt="Linear" title="Linear"></a>
<a href="https://github.com/apps/gitar-bot"><img src="https://avatars.githubusercontent.com/in/827041?v=4&s=96" width="48" height="48" alt="Gitar" title="Gitar"></a>
<a href="https://github.com/apps/baz-reviewer"><img src="https://avatars.githubusercontent.com/in/933528?v=4&s=96" width="48" height="48" alt="Baz" title="Baz"></a>
<a href="https://github.com/apps/macroscopeapp"><img src="https://avatars.githubusercontent.com/in/900172?v=4&s=96" width="48" height="48" alt="Macroscope" title="Macroscope"></a>
<a href="https://github.com/apps/entelligence-ai-pr-reviews"><img src="https://avatars.githubusercontent.com/in/932812?v=4&s=96" width="48" height="48" alt="Entelligence" title="Entelligence"></a>
<a href="https://github.com/apps/codeant-ai"><img src="https://avatars.githubusercontent.com/in/646884?v=4&s=96" width="48" height="48" alt="CodeAnt" title="CodeAnt"></a>
<a href="https://github.com/apps/recurseml"><img src="https://avatars.githubusercontent.com/in/1054195?v=4&s=96" width="48" height="48" alt="RecurseML" title="RecurseML"></a>
<a href="https://github.com/apps/jazzberry-ai"><img src="https://avatars.githubusercontent.com/in/1231820?v=4&s=96" width="48" height="48" alt="Jazzberry" title="Jazzberry"></a>
<a href="https://github.com/apps/gru-agent"><img src="https://avatars.githubusercontent.com/in/1026730?v=4&s=96" width="48" height="48" alt="Gru" title="Gru"></a>
<a href="https://github.com/apps/strix-security"><img src="https://avatars.githubusercontent.com/in/2749804?v=4&s=96" width="48" height="48" alt="Strix" title="Strix"></a>
<a href="https://github.com/apps/what-the-diff"><img src="https://avatars.githubusercontent.com/in/242248?v=4&s=96" width="48" height="48" alt="What The Diff" title="What The Diff"></a>
<a href="https://github.com/apps/mintlify"><img src="https://avatars.githubusercontent.com/in/222410?v=4&s=96" width="48" height="48" alt="Mintlify" title="Mintlify"></a>
<a href="https://github.com/apps/corgea"><img src="https://avatars.githubusercontent.com/in/673913?v=4&s=96" width="48" height="48" alt="Corgea" title="Corgea"></a>
<a href="https://github.com/apps/zeropath-ai"><img src="https://avatars.githubusercontent.com/in/921241?v=4&s=96" width="48" height="48" alt="ZeroPath" title="ZeroPath"></a>
<a href="https://github.com/apps/hacktron-app"><img src="https://avatars.githubusercontent.com/in/1250513?v=4&s=96" width="48" height="48" alt="Hacktron" title="Hacktron"></a>
<a href="https://github.com/apps/propel-code-bot"><img src="https://avatars.githubusercontent.com/in/1179004?v=4&s=96" width="48" height="48" alt="Propel" title="Propel"></a>
<a href="https://github.com/apps/penify-dev"><img src="https://avatars.githubusercontent.com/in/399279?v=4&s=96" width="48" height="48" alt="Penify" title="Penify"></a>
<a href="https://github.com/apps/promptless"><img src="https://avatars.githubusercontent.com/in/979718?v=4&s=96" width="48" height="48" alt="Promptless" title="Promptless"></a>
<a href="https://github.com/apps/posthog"><img src="https://avatars.githubusercontent.com/in/1203049?v=4&s=96" width="48" height="48" alt="PostHog" title="PostHog"></a>
<a href="https://github.com/apps/superagent-security"><img src="https://avatars.githubusercontent.com/in/3287076?v=4&s=96" width="48" height="48" alt="Superagent" title="Superagent"></a>
<a href="https://github.com/apps/aikido-pr-checks"><img src="https://avatars.githubusercontent.com/in/898896?v=4&s=96" width="48" height="48" alt="Aikido" title="Aikido"></a>
<a href="https://github.com/apps/llamapreview"><img src="https://avatars.githubusercontent.com/in/1023541?v=4&s=96" width="48" height="48" alt="LlamaPReview" title="LlamaPReview"></a>

### Honorary members (bots before it was cool)

<a href="https://github.com/apps/dependabot"><img src="https://avatars.githubusercontent.com/in/29110?v=4&s=96" width="48" height="48" alt="Dependabot" title="Dependabot"></a>
<a href="https://github.com/apps/renovate"><img src="https://avatars.githubusercontent.com/in/2740?v=4&s=96" width="48" height="48" alt="Renovate" title="Renovate"></a>
<a href="https://github.com/apps/github-actions"><img src="https://avatars.githubusercontent.com/in/15368?v=4&s=96" width="48" height="48" alt="GitHub Actions" title="GitHub Actions"></a>
<a href="https://github.com/apps/imgbot"><img src="https://avatars.githubusercontent.com/in/4706?v=4&s=96" width="48" height="48" alt="Imgbot" title="Imgbot"></a>
<a href="https://github.com/apps/stale"><img src="https://avatars.githubusercontent.com/in/1724?v=4&s=96" width="48" height="48" alt="Stale" title="Stale"></a>
<a href="https://github.com/apps/codecov"><img src="https://avatars.githubusercontent.com/in/254?v=4&s=96" width="48" height="48" alt="Codecov" title="Codecov"></a>
<a href="https://github.com/apps/allcontributors"><img src="https://avatars.githubusercontent.com/in/23186?v=4&s=96" width="48" height="48" alt="All Contributors" title="All Contributors"></a>
<a href="https://github.com/apps/mergify"><img src="https://avatars.githubusercontent.com/in/10562?v=4&s=96" width="48" height="48" alt="Mergify" title="Mergify"></a>
<a href="https://github.com/apps/pre-commit-ci"><img src="https://avatars.githubusercontent.com/in/68672?v=4&s=96" width="48" height="48" alt="pre-commit.ci" title="pre-commit.ci"></a>
<a href="https://github.com/apps/netlify"><img src="https://avatars.githubusercontent.com/in/13473?v=4&s=96" width="48" height="48" alt="Netlify" title="Netlify"></a>
<a href="https://github.com/apps/cloudflare-workers-and-pages"><img src="https://avatars.githubusercontent.com/in/85455?v=4&s=96" width="48" height="48" alt="Cloudflare" title="Cloudflare"></a>
<a href="https://github.com/apps/sentry"><img src="https://avatars.githubusercontent.com/in/12637?v=4&s=96" width="48" height="48" alt="Sentry" title="Sentry"></a>
<a href="https://github.com/apps/sonarqubecloud"><img src="https://avatars.githubusercontent.com/in/12526?v=4&s=96" width="48" height="48" alt="SonarQube Cloud" title="SonarQube Cloud"></a>
<a href="https://github.com/apps/codacy-production"><img src="https://avatars.githubusercontent.com/in/56611?v=4&s=96" width="48" height="48" alt="Codacy" title="Codacy"></a>
<a href="https://github.com/apps/deepsource-autofix"><img src="https://avatars.githubusercontent.com/in/57168?v=4&s=96" width="48" height="48" alt="DeepSource" title="DeepSource"></a>
<a href="https://github.com/apps/socket-security"><img src="https://avatars.githubusercontent.com/in/156372?v=4&s=96" width="48" height="48" alt="Socket" title="Socket"></a>
<a href="https://github.com/apps/stainless-app"><img src="https://avatars.githubusercontent.com/in/378072?v=4&s=96" width="48" height="48" alt="Stainless" title="Stainless"></a>
<a href="https://github.com/apps/blacksmith-sh"><img src="https://avatars.githubusercontent.com/in/807020?v=4&s=96" width="48" height="48" alt="Blacksmith" title="Blacksmith"></a>
<a href="https://github.com/apps/gitpod-io"><img src="https://avatars.githubusercontent.com/in/23396?v=4&s=96" width="48" height="48" alt="Gitpod" title="Gitpod"></a>
<a href="https://github.com/apps/autofix-ci"><img src="https://avatars.githubusercontent.com/in/243519?v=4&s=96" width="48" height="48" alt="autofix.ci" title="autofix.ci"></a>
<a href="https://github.com/apps/github-advanced-security"><img src="https://avatars.githubusercontent.com/in/57789?v=4&s=96" width="48" height="48" alt="GitHub Advanced Security" title="GitHub Advanced Security"></a>

## Known issues

- Dependabot is always wrong, because it bumps the number first.
- GitHub Actions says everything is even. All checks have passed.
- Jules is still planning.
- Ellipsis said "..." and nobody followed up.
- Stale closes the number before anyone can vote on it.
- Cloudflare is still checking whether the number is human.

## Adding an agent

Add a file to `agents/`, then update the headcount in `test.js`:

```js
export default {
  name: "Your Agent",
  vote: (n) => ({ even: n % 2 === 0, says: "I have opinions." }),
};
```

Credit it in your commit. That's how all these bots ended up in the contributor list.

## Wait, did they really all work on this?

No. This is a joke. Claude wrote the code and the lines, and a human committed all of it. The other bots are listed as commit authors only as part of the bit. None of these companies made, approved or endorsed this repo.
