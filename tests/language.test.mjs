import test from "node:test";
import assert from "node:assert/strict";

import {
  applyLanguage,
  resolveInitialLanguage,
  translations,
} from "../script.js";

test("stored language overrides the browser locale", () => {
  assert.equal(resolveInitialLanguage("zh", "en-US"), "zh");
  assert.equal(resolveInitialLanguage("en", "zh-CN"), "en");
});

test("browser locale selects Chinese only for zh locales", () => {
  assert.equal(resolveInitialLanguage(null, "zh-CN"), "zh");
  assert.equal(resolveInitialLanguage(null, "en-US"), "en");
});

test("invalid stored language falls back to the browser locale", () => {
  assert.equal(resolveInitialLanguage("invalid", "zh-CN"), "zh");
});

test("English and Chinese translations expose the same complete interface", () => {
  const expectedKeys = [
    "siteName",
    "articlesNav",
    "githubLabel",
    "linkedinLabel",
    "zhihuLabel",
    "primaryNavAria",
    "switchLabel",
    "kicker",
    "heading",
    "description",
    "profileHeading",
    "profileDescription",
    "projectsNav",
    "projectsHeading",
    "ellisTitle",
    "ellisAria",
    "ellisSummary",
    "ellisWebsite",
    "ellisCode",
    "ellisReport",
    "ellisDemo",
    "interestsHeading",
    "interest1",
    "interest2",
    "interest3",
    "educationHeading",
    "nanjingUniversity",
    "nanjingDegree",
    "nanjingDates",
    "beijingJiaotongUniversity",
    "beijingDegree",
    "beijingDates",
    "profileImageAlt",
    "latest",
    "count",
    "topic",
    "date",
    "readingTime",
    "articleTitle",
    "articleSummary",
    "articleAria",
    "article2Date",
    "article2ReadingTime",
    "article2Title",
    "article2Summary",
    "article2Aria",
    "article3Date",
    "article3ReadingTime",
    "article3Title",
    "article3Summary",
    "article3Aria",
    "article4Title",
    "article4Aria",
    "article4Date",
    "article4ReadingTime",
    "article4Summary",
    "footer",
    "githubAria",
    "linkedinAria",
    "zhihuAria",
  ].sort();

  assert.deepEqual(Object.keys(translations.en).sort(), expectedKeys);
  assert.deepEqual(Object.keys(translations.zh).sort(), expectedKeys);
});

test("English profile copy preserves the approved introduction", () => {
  assert.equal(
    translations.en.profileDescription,
    "I’m a software engineer working on self-evolving agent systems, with a focus on context management for long-horizon tasks. I built ELLIS, an open-source framework that runs on top of coding agents such as Claude Code and Codex. It archives every verified solution in a version tree and turns isolated runs into a cumulative search, so that each run builds on the experience of earlier ones. As a demonstration, Inkling 2 Mini used ELLIS to build its own inference engine in 20 hours, and the engine runs 1.49× faster than llama.cpp on its target workload. This work builds on my three years in industry, where I built production multi-agent and retrieval systems serving users at scale.",
  );
});

test("Chinese profile copy preserves the approved introduction", () => {
  assert.equal(
    translations.zh.profileDescription,
    "我是一名软件工程师，研究自进化智能体系统，重点关注长程任务中的上下文管理。我构建了 ELLIS，一个运行在 Claude Code、Codex 等编程智能体之上的开源框架。它把每个经过验证的解归档到版本树中，将彼此孤立的运行组织成持续积累的搜索，让每次运行都建立在此前运行的经验之上。作为演示，Inkling 2 Mini 借助 ELLIS 用 20 小时为自己构建了推理引擎，它在目标负载上比 llama.cpp 快 1.49 倍。这些工作建立在我三年的工业界经验之上，期间我构建了服务大规模用户的生产级多智能体与检索系统。",
  );
});

test("both locales expose exact Zhihu labels", () => {
  assert.equal(translations.en.zhihuLabel, "Zhihu");
  assert.equal(translations.en.zhihuAria, "Visit Mei's Zhihu profile");
  assert.equal(translations.zh.zhihuLabel, "知乎");
  assert.equal(translations.zh.zhihuAria, "访问 Mei 的知乎主页");
});

test("both locales describe the inference article", () => {
  assert.equal(translations.en.siteName, "XIE MEI / 谢媚");
  assert.equal(translations.zh.siteName, "XIE MEI / 谢媚");
  assert.equal(translations.en.githubAria, "Visit Xie Mei's GitHub profile");
  assert.equal(translations.zh.primaryNavAria, "主导航");
  assert.equal(
    translations.en.article2Title,
    "How Transformer LLMs Generate Text",
  );
  assert.equal(translations.zh.article2Title, "Transformer LLM 如何生成文本");
  assert.match(translations.en.article2Summary, /Prefill.*Decode.*KV cache/i);
  assert.match(translations.zh.article2Summary, /Prefill.*Decode.*KV Cache/i);
  assert.equal(translations.en.count, "4 articles");
  assert.equal(translations.zh.count, "4 篇文章");
});

test("both locales describe the Claude watermark article", () => {
  assert.equal(
    translations.en.article3Title,
    "How Claude’s Text Watermark Works",
  );
  assert.equal(translations.zh.article3Title, "Claude 文本水印如何工作");
  assert.match(translations.en.article3Summary, /secret.*key.*token.*sampling/i);
  assert.match(translations.zh.article3Summary, /密钥.*token.*采样/i);
});

test("applying a language updates visible copy, accessible labels, and document language", () => {
  const textNode = {
    dataset: { i18n: "heading" },
    textContent: "",
    lang: "",
    setAttribute(name, value) {
      if (name === "lang") this.lang = value;
    },
  };
  const ariaNode = {
    dataset: { i18nAria: "articleAria" },
    ariaLabel: "",
    setAttribute(name, value) {
      if (name === "aria-label") this.ariaLabel = value;
    },
  };
  const root = {
    documentElement: { lang: "en" },
    querySelectorAll(selector) {
      if (selector === "[data-i18n]") return [textNode];
      if (selector === "[data-i18n-aria]") return [ariaNode];
      return [];
    },
  };

  applyLanguage(root, "zh");

  assert.equal(textNode.textContent, "知识库");
  assert.equal(textNode.lang, "zh");
  assert.equal(ariaNode.ariaLabel, "阅读《初学 Transformer LLM》");
  assert.equal(root.documentElement.lang, "zh");
});

test("applying a language localizes the portrait alternative text", () => {
  const portrait = {
    dataset: { i18nAlt: "profileImageAlt" },
    alt: "",
    setAttribute(name, value) {
      if (name === "alt") this.alt = value;
    },
  };
  const root = {
    documentElement: { lang: "en" },
    querySelectorAll(selector) {
      return selector === "[data-i18n-alt]" ? [portrait] : [];
    },
  };

  applyLanguage(root, "zh");

  assert.equal(portrait.alt, "Mei 的个人照片");
});
