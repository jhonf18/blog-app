<script setup lang="ts">
import { profile } from "~/utils/content/profile";

// Change it when the text of the page changes
const LAST_UPDATED = "2026-12-12";

const description = "What data this site keeps about you and what it is used for.";

useSeoMeta({
  title: "Privacy",
  ogTitle: "Privacy",
  description,
  ogDescription: description,
});
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <h1 class="text-2xl sm:text-3xl font-bold mb-2">Privacy</h1>
    <p class="mb-4 text-sm text-gray-500">
      Last updated: <time :datetime="LAST_UPDATED">{{ formatDate(LAST_UPDATED) }}</time>
    </p>
    <p class="text-gray-600 mb-6 sm:mb-8">{{ description }}</p>

    <InfoSection id="contact" title="Who is responsible">
      <p>
        This is the personal site of {{ profile.name }}, in Colombia, who is
        responsible for the data described here.
      </p>
      <p>
        Contact: <span class="font-semibold">{{ profile.contactEmail }}</span>
      </p>
    </InfoSection>

    <InfoSection id="data" title="What is kept">
      <p>
        You can read the site without an account. If you sign in, which is
        handled by Clerk, the database of this site keeps:
      </p>
      <ul class="list-disc pl-5 space-y-1">
        <li>the identifier of your account;</li>
        <li>
          your name: your first and last name, or your username. It is never
          taken from your email;
        </li>
        <li>your email and your profile picture;</li>
        <li>your comments, with their dates, and your claps.</li>
      </ul>
      <p>
        It is used to sign you in, to show who wrote each comment, to limit the
        claps and to prevent abuse. It is not sold.
      </p>
    </InfoSection>

    <InfoSection id="public" title="What is public">
      <ul class="list-disc pl-5 space-y-1">
        <li>Your name and picture are shown next to your comments.</li>
        <li>
          Claps are shown as totals. The data of comments and claps that the site
          sends to the browsers includes the identifier of the account.
        </li>
        <li>Your email is never public.</li>
      </ul>
    </InfoSection>

    <InfoSection id="cookies" title="Cookies and storage">
      <p>This site adds no analytics, advertising or tracking cookies.</p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Clerk uses cookies and browser storage to keep you signed in.</li>
        <li>
          The session storage of your browser keeps which posts you have opened,
          with their totals, to count one view per session. It does not identify
          you and it is removed when you close the tab.
        </li>
      </ul>
    </InfoSection>

    <InfoSection id="technical" title="Technical data">
      <ul class="list-disc pl-5 space-y-1">
        <li>Views and shares of the posts are anonymous counters.</li>
        <li>
          Your IP address is used in memory to limit the number of requests. The
          application does not save it.
        </li>
        <li>
          Technical logs include the address of each request, with what you search
          in the blog. The error logs may also include data sent in the request,
          and their files are removed after about 14 days.
        </li>
        <li>
          The hosting provider may record your IP address and keep its own logs,
          under its own policy.
        </li>
      </ul>
    </InfoSection>

    <InfoSection id="third-parties" title="Third parties">
      <ul class="list-disc pl-5 space-y-1">
        <li>
          Clerk manages the accounts. Its code is loaded in every page, so it
          receives your IP address even if you do not sign in. See the
          <a
            href="https://clerk.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            class="link"
            >privacy policy of Clerk</a
          >.
        </li>
        <li>
          Some images of the posts and the profile pictures are loaded from other
          sites, which receive your IP address.
        </li>
        <li>The hosting and database providers store the data of the site.</li>
        <li>
          Links to other sites, like the course materials or the share buttons,
          follow the policies of those sites.
        </li>
      </ul>
    </InfoSection>

    <InfoSection id="deletion" title="Deleting your account">
      <p>
        You can delete your account from "Manage account", in the menu of your
        picture. Then:
      </p>
      <ul class="list-disc pl-5 space-y-1">
        <li>
          your email and picture are removed from the database of this site, and
          your name is replaced by "Deleted user";
        </li>
        <li>your comments and claps stay, linked to the identifier of the account.</li>
      </ul>
      <p>
        To remove your comments, delete them before closing the account. For the
        ones with replies, which can't be deleted from the site, write to the
        contact email.
      </p>
    </InfoSection>

    <InfoSection id="rights" title="Your rights">
      <p>
        Under Law 1581 of 2012 of Colombia you can know, update, rectify and
        delete your personal data, ask for proof of your authorization and revoke
        it. Write to the contact email. If your request is not attended, you can
        complain to the Superintendencia de Industria y Comercio.
      </p>
      <p class="text-sm text-gray-500">
        This page is informative and is not legal advice.
      </p>
    </InfoSection>
  </main>
</template>
