<script setup lang="ts">
import katex from "katex";
import "katex/dist/katex.min.css";

const description = "How to use the accounts, comments, formulas and claps.";

useSeoMeta({
  title: "Help",
  ogTitle: "Using the blog",
  description,
  ogDescription: description,
});

const FORMATTING = [
  { type: "**bold**", result: "Bold text" },
  { type: "*italic*", result: "Italic text" },
  { type: "~~strike~~", result: "Struck text" },
  { type: "`code`", result: "Code in the line" },
  { type: "> quote", result: "A quote" },
  { type: "- item", result: "A list" },
  { type: "1. item", result: "A numbered list" },
  { type: "```", result: "A code block, after a space or Enter" },
];

// The examples are fixed, so their HTML can be written in the page
const FORMULAS = [
  "$x^2 + y^2 = z^2$",
  "$\\frac{a}{b}$",
  "$\\sqrt{2} \\notin \\mathbb{Q}$",
  "$\\alpha, \\beta \\in \\mathbb{R}$",
  "$$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$$",
  "$$\\int_0^1 f(x)\\,dx$$",
].map((source) => {
  const displayMode = source.startsWith("$$");
  const delimiter = displayMode ? 2 : 1;

  return {
    source,
    html: katex.renderToString(source.slice(delimiter, -delimiter), {
      displayMode,
    }),
  };
});
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <h1 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Using the blog</h1>
    <p class="text-gray-600 mb-6 sm:mb-8">{{ description }}</p>

    <InfoSection id="account" title="Account">
      <p>
        Reading does not require an account. To comment or give claps you have to
        log in. The accounts are managed by Clerk, and what is kept about you is
        in the <nuxt-link to="/privacy" class="link">privacy page</nuxt-link>.
      </p>
    </InfoSection>

    <InfoSection id="comments" title="Comments">
      <p>
        Select some text to see the formatting menu, or write it directly:
      </p>
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left border-b border-gray-200">
            <th class="py-2 pr-4">You type</th>
            <th class="py-2">You get</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in FORMATTING" :key="row.type" class="border-b border-gray-100">
            <td class="py-2 pr-4"><code class="px-1 rounded bg-gray-200">{{ row.type }}</code></td>
            <td class="py-2">{{ row.result }}</td>
          </tr>
        </tbody>
      </table>
      <ul class="list-disc pl-5 space-y-1">
        <li>A comment can have up to 2,000 characters.</li>
        <li>You can edit your comments, and delete the ones without replies.</li>
        <li>
          To avoid spam, you can publish, edit or delete up to 20 times every 10
          minutes.
        </li>
      </ul>
    </InfoSection>

    <InfoSection id="math" title="Formulas">
      <p>
        Write LaTeX between <code class="px-1 rounded bg-gray-200">$…$</code> to
        have a formula in the line, or between
        <code class="px-1 rounded bg-gray-200">$$…$$</code> to show it in its own
        block.
      </p>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left border-b border-gray-200">
              <th class="py-2 pr-4">You type</th>
              <th class="py-2">You get</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="formula in FORMULAS" :key="formula.source" class="border-b border-gray-100">
              <td class="py-2 pr-4">
                <code class="px-1 rounded bg-gray-200 break-all sm:whitespace-nowrap">{{ formula.source }}</code>
              </td>
              <td class="py-2" v-html="formula.html"></td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul class="list-disc pl-5 space-y-1">
        <li>Click on a formula to edit it.</li>
        <li>
          Deleting next to a formula does not remove it at once: its text appears
          with one <code class="px-1 rounded bg-gray-200">$</code> less.
        </li>
        <li>
          To write a dollar sign that does not start a formula, use
          <code class="px-1 rounded bg-gray-200">\$</code>. Nothing is converted
          inside code.
        </li>
      </ul>
      <p>
        See the
        <a
          href="https://katex.org/docs/supported.html"
          target="_blank"
          rel="noopener noreferrer"
          class="link"
          >functions supported by KaTeX</a
        >.
      </p>
    </InfoSection>

    <InfoSection id="claps" title="Claps">
      <p>
        Claps show that you liked something. You can give up to 10 to each post
        and to each comment.
      </p>
    </InfoSection>

    <InfoSection id="guidelines" title="Guidelines">
      <ul class="list-disc pl-5 space-y-1">
        <li>Be respectful.</li>
        <li>Do not send spam.</li>
        <li>Do not publish personal data of other people.</li>
      </ul>
      <p>The comments that do not follow these rules can be removed.</p>
    </InfoSection>

    <InfoSection id="teaching" title="Teaching">
      <p>
        The materials of the
        <nuxt-link to="/teaching" class="link">courses</nuxt-link> are links to
        external files, shared to help you study.
      </p>
    </InfoSection>
  </main>
</template>
