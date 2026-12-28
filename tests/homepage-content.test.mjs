import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("homepage links to all published articles", () => {
  assert.match(
    html,
    /href="articles\/transformer-llms-for-beginners\/"/,
  );
  assert.doesNotMatch(
    html,
    /href="https:\/\/xiemeimeiaaa\.github\.io\/transformer-llms-for-beginners\/"/,
  );
  assert.match(html, /articles\/transformer-inference-kv-cache\//);
  assert.match(html, /articles\/claude-text-watermark\//);
  assert.match(html, /articles\/linear-attention-and-gated-linear-attention\//);
  assert.equal((html.match(/class="post-entry"/g) ?? []).length, 4);
  assert.doesNotMatch(html, /class="article-card"/);
});

test("post list exposes localized copy and accessible labels", () => {
  for (const key of [
    "article2Title",
    "article2Summary",
    "article2Aria",
    "article2ReadingTime",
    "article2Date",
  ]) {
    assert.match(html, new RegExp(`data-i18n(?:-aria)?="${key}"`));
  }
});

test("homepage exposes Mei's profile and social destinations", () => {
  assert.ok(html.includes("<title>Xie Mei / 谢媚</title>"));
  assert.match(html, /class="profile-intro"/);
  assert.match(html, /src="\/assets\/mei-profile\.png"/);
  assert.match(
    html,
    /<strong data-i18n="profileFocus">genuinely learn and operate efficiently<\/strong>/,
  );
  assert.match(html, /href="https:\/\/github\.com\/xiemeimeiaaa"/);
  assert.match(
    html,
    /href="https:\/\/www\.linkedin\.com\/in\/mei-xie-7ab332301\/"/,
  );
  assert.match(html, /data-i18n-alt="profileImageAlt"/);
});

test("profile links expose three ordered outline brand icons", () => {
  const profileStart = html.indexOf('class="profile-links"');
  const githubIndex = html.indexOf(
    'href="https://github.com/xiemeimeiaaa"',
    profileStart,
  );
  const linkedinIndex = html.indexOf(
    'href="https://www.linkedin.com/in/mei-xie-7ab332301/"',
    githubIndex,
  );
  const zhihuIndex = html.indexOf(
    'href="https://www.zhihu.com/people/wasabimiao-miao-miao"',
    linkedinIndex,
  );

  assert.ok(githubIndex > profileStart);
  assert.ok(linkedinIndex > githubIndex);
  assert.ok(zhihuIndex > linkedinIndex);
  assert.equal((html.match(/class="profile-link"/g) ?? []).length, 3);
  assert.equal((html.match(/stroke="currentColor"/g) ?? []).length, 3);
  assert.equal((html.match(/stroke-width="2"/g) ?? []).length, 3);
  assert.equal((html.match(/stroke-linecap="round"/g) ?? []).length, 3);
  assert.equal((html.match(/stroke-linejoin="round"/g) ?? []).length, 3);
});

test("Claude watermark article card exposes localized copy and an accessible label", () => {
  for (const key of [
    "article3Title",
    "article3Summary",
    "article3Aria",
    "article3ReadingTime",
    "article3Date",
  ]) {
    assert.match(html, new RegExp(`data-i18n(?:-aria)?="${key}"`));
  }
});

test("homepage presents ELLIS in a projects section after education", () => {
  const projectsIndex = html.indexOf('class="projects"');
  const educationIndex = html.indexOf('class="education"');

  assert.ok(educationIndex > html.indexOf('class="profile-intro"'));
  assert.ok(projectsIndex > educationIndex);
  assert.ok(html.indexOf('class="articles"') > projectsIndex);
  assert.match(html, /href="#projects" data-i18n="projectsNav"/);
  assert.match(html, /href="https:\/\/ellis-x\.github\.io\/"/);
  assert.match(html, /href="https:\/\/github\.com\/ellis-x\/ELLIS"/);
  assert.doesNotMatch(html, /research-figure|research-results/);
  for (const key of ["ellisTitle", "ellisSummary", "ellisWebsite", "ellisCode", "ellisReport", "ellisDemo"]) {
    assert.match(html, new RegExp(`data-i18n="${key}"`));
  }
});

test("homepage lists interests between education and projects", () => {
  const interestsIndex = html.indexOf('class="interests"');

  assert.ok(interestsIndex > html.indexOf('class="education"'));
  assert.ok(html.indexOf('class="projects"') > interestsIndex);
  assert.equal((html.match(/data-i18n="interest\d"/g) ?? []).length, 3);
  assert.match(html, />Operations Research &amp; Optimization</);
  assert.match(html, />Recursive Self-Improvement \(RSI\)</);
  assert.match(html, />Multi-agent systems</);
});
