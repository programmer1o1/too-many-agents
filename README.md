# too-many-agents

Is your number even? 40 bots will vote on it.

```bash
node cli.js 7
```

```text
Claude               ODD  You're absolutely right to ask about 7!
Cursor               ODD  Done! I also edited 46 files you didn't mention.
Dependabot          EVEN  Bumped 7 to 8 and checked that instead.
Devin                ODD  Booted a VM, opened a browser and searched "is 7 even".
GitHub Actions      EVEN  All checks have passed.
Lovable              ODD  I gave 7 a landing page with a purple gradient.
...

2 even, 35 odd, 3 abstained.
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

### Honorary members (bots before it was cool)

<a href="https://github.com/apps/dependabot"><img src="https://avatars.githubusercontent.com/in/29110?v=4&s=96" width="48" height="48" alt="Dependabot" title="Dependabot"></a>
<a href="https://github.com/apps/renovate"><img src="https://avatars.githubusercontent.com/in/2740?v=4&s=96" width="48" height="48" alt="Renovate" title="Renovate"></a>
<a href="https://github.com/apps/github-actions"><img src="https://avatars.githubusercontent.com/in/15368?v=4&s=96" width="48" height="48" alt="GitHub Actions" title="GitHub Actions"></a>
<a href="https://github.com/apps/imgbot"><img src="https://avatars.githubusercontent.com/in/4706?v=4&s=96" width="48" height="48" alt="Imgbot" title="Imgbot"></a>

## Known issues

- Dependabot is always wrong, because it bumps the number first.
- GitHub Actions says everything is even. All checks have passed.
- Jules is still planning.
- Ellipsis said "..." and nobody followed up.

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
