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
    "profileOpening",
    "profileFocus",
    "profileDescription",
    "profileInsight",
    "profileBackground",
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
    translations.en.profileOpening + translations.en.profileFocus + translations.en.profileDescription,
    "I’m interested in how agents can genuinely learn. For me, a sign of learning is that an experience changes how an agent approaches a problem it has never seen before.",
  );
  assert.equal(
    translations.en.profileInsight,
    "What draws me to recursive self-improvement (RSI) is the possibility that agents can improve the way they learn. I’m exploring how they can refine their strategies at test time and learn from one another in multi-agent systems.",
  );
  assert.equal(
    translations.en.profileBackground,
    "Previously, I spent three years in industry as a software engineer, building multi-agent systems and information retrieval services.",
  );
});

test("Chinese profile copy preserves the approved introduction", () => {
  assert.equal(
    translations.zh.profileOpening + translations.zh.profileFocus + translations.zh.profileDescription,
    "我关注智能体如何真正学会学习。在我看来，判断智能体是否学到了东西，可以看过去的经验如何改变它面对全新问题时的思路。",
  );
  assert.equal(
    translations.zh.profileInsight,
    "递归自我改进（RSI）最吸引我的地方，是智能体有可能改进自己的学习方式。我正在探索智能体如何在推理过程中调整策略，以及如何在多智能体系统中相互学习。",
  );
  assert.equal(
    translations.zh.profileBackground,
    "此前，我在工业界做了三年软件工程师，开发多智能体系统和信息检索服务。",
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
