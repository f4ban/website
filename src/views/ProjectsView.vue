<template>
  <section class="pt-page">
    <div class="container pb-5">
      <div class="row mb-4">
        <div class="col">
          <h1>Projects</h1>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col">
          <p>Here are some of my best projects!</p>
        </div>
      </div>
      <div v-if="loading" class="row">
        <div class="col">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
      <div v-else class="row justify-content-center">
        <div v-if="error" class="col">
          <div class="alert alert-danger" role="alert">
            {{ error }}
          </div>
        </div>
        <div
          v-for="(project, i) in projects"
          v-else
          :key="`project-${project.name}`"
          class="col-10 col-lg-6 col-xl-4 pb-4"
        >
          <transition name="fade" appear>
            <section
              class="card text-white bg-dark border-dark h-100"
              :style="{ transitionDelay: `${i * 70}ms` }"
            >
              <template v-if="project.image">
                <a
                  :href="project.url"
                  class="card-link overflow-hidden"
                  target="_blank"
                >
                  <img
                    :src="project.image"
                    class="card-img-top"
                    :class="{
                      'card-img-contain': project.fit === 'contain',
                      'card-img-icon': project.fit === 'icon',
                      'card-img-fill': project.fit === 'fill',
                      'card-img-top-pos': project.position === 'top',
                    }"
                    :alt="`Screenshot of ${project.name}`"
                  />
                </a>
              </template>
              <div class="card-body d-flex flex-column">
                <h2 class="card-title h4">{{ project.name }}</h2>
                <!-- eslint-disable vue/no-v-html -->
                <p
                  class="card-description mb-auto text-start"
                  v-html="project.description"
                />
                <div>
                  <h3 class="visually-hidden">Tags</h3>
                  <ul class="tags">
                    <li
                      v-for="tag in project.expand.tags"
                      :key="tag.id"
                      class="badge rounded-pill mx-1"
                      :class="{ 'bg-info': !tag.color }"
                      :style="{ backgroundColor: tag.color }"
                    >
                      {{ tag.title }}
                    </li>
                  </ul>
                </div>
              </div>
              <a :href="project.url" class="card-link" target="_blank">
                <div class="card-footer">
                  <component
                    :is="project.icon"
                    v-if="project.icon"
                    class="px-1"
                    style="font-size: 1.25em"
                  />
                  <span class="font-monospace">
                    {{ project.pretty_url }}
                  </span>
                </div>
              </a>
            </section>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, shallowRef } from "vue";
import GitHubIcon from "~icons/simple-icons/github";
import GlobeIcon from "~icons/mdi/web";

const tagColors = {
  C: "#3b82f6",
  Grafana: "#f59e0b",
  Prometheus: "#ef4444",
  Docker: "#0ea5e9",
  Linux: "#475569",
  Vuejs: "#10b981",
  GitHubWorkflows: "#6b7280",
  Nginx: "#16a34a",
  "Emacs Lisp": "#c065db",
  DevContainer: "#8b5cf6",
  GitHub: "#6b7280",
  Kubernetes: "#326ce5",
  Proxmox: "#e57000",
  ArgoCD: "#ef7b4d",
  Cloudflare: "#f38020",
};

const projectsData = [
  {
    id: 1,
    name: "Mini Solar Station",
    url: "https://solar.markl.dev",
    description:
      "Monitoring a microinverter by scraping data from its web interface, converting it into Prometheus metrics and visualizing it with Grafana.",
    image: "/images/projects/grafana.webp",
    position: "top",
    tags: [
      { title: "Grafana", color: tagColors.Grafana },
      { title: "Prometheus", color: tagColors.Prometheus },
      { title: "Docker", color: tagColors.Docker },
    ],
  },
  {
    id: 2,
    name: "DWL Dynamic Window Manager",
    url: "https://github.com/F4ban/dwl",
    description:
      "Personal fork of the dynamic tiling window manager DWL for Linux and FreeBSD.",
    image: "/images/projects/dwl.webp",
    fit: "fill",
    tags: [
      { title: "Linux", color: tagColors.Linux },
      { title: "C", color: tagColors.C },
    ],
  },
  {
    id: 3,
    name: "Portfolio Website",
    url: "https://markl.dev",
    description:
      "This website, built with Vue.js and GitHub Workflows for automated building and testing.",
    image: "/images/thumb.png",
    tags: [
      { title: "Vue.js", color: tagColors.Vuejs },
      { title: "GitHub Workflows", color: tagColors.GitHubWorkflows },
      { title: "Docker", color: tagColors.Docker },
    ],
  },
  {
    id: 4,
    name: "High Availability Weather Service",
    url: "https://wetter.markl.dev",
    description:
      "A weather station connected to WeeWX, generating static pages served through redundant Nginx web servers.",
    image: "/images/projects/weewx.webp",
    position: "top",
    tags: [
      { title: "Nginx", color: tagColors.Nginx },
      { title: "Docker", color: tagColors.Docker },
    ],
  },
  {
    id: 5,
    name: "codespaces.el",
    url: "https://github.com/f4ban/codespaces.el",
    description:
      "An Emacs package for managing GitHub Codespaces and connecting to them via TRAMP, with a completing-read UI for selecting from your codespaces.",
    image: "/images/projects/codespaces.gif",
    fit: "contain",
    tags: [
      { title: "DevContainer", color: tagColors.DevContainer },
      { title: "Emacs Lisp", color: tagColors["Emacs Lisp"] },
      { title: "GitHub", color: tagColors.GitHub },
    ],
  },
  {
    id: 6,
    name: "FM-NETZ",
    url: "https://fm-netz.de",
    description:
      "Side business: web hosting and web design for 15 small clients, including non-profit associations. Websites run on a k3s Kubernetes cluster on Proxmox, deployed via GitOps, with Cloudflare for DNS, WAF and CDN.",
    image: "/images/projects/fm-netz.png",
    fit: "icon",
    tags: [
      { title: "Kubernetes", color: tagColors.Kubernetes },
      { title: "Proxmox", color: tagColors.Proxmox },
      { title: "ArgoCD", color: tagColors.ArgoCD },
      { title: "Cloudflare", color: tagColors.Cloudflare },
    ],
  },
];

const projects = shallowRef([]);
const loading = ref(false);
const error = ref(null);

projects.value = projectsData.map((project) => {
  let image = project.image || ""; // Directly use the image URL from project data
  let icon = GlobeIcon;
  if (project.url.match(/^https:\/\/github\.com/)) {
    icon = GitHubIcon;
  }
  return {
    ...project,
    icon,
    pretty_url: project.url
      .replace(/^(\w+:)?\/\//, "")
      .replace(/^github\.com\//, ""),
    image,
    expand: {
      tags: project.tags.sort((a, b) => a.title.localeCompare(b.title)),
    },
  };
});
</script>

<style scoped lang="scss">
.tags {
  margin-bottom: 0;
  padding-left: 0;
}
.card {
  border: 5px solid #2e3440; /* Nord dark gray */
  border-radius: 0.75rem;
  background-color: #1a1a1a;
  overflow: hidden;
  transition: box-shadow 0.2s ease;
  box-shadow: 0 0 18px rgba(0, 0, 0, 0.4);
}

.card-img-top {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: center;
  background-color: #1a1a1a;
  display: block;
  /* Add fading / desaturation */
  filter: grayscale(20%) brightness(80%); /* adjust percentages as needed */
}

.card-img-contain {
  object-fit: contain;
  background-color: #3a3736;
}

.card-img-icon {
  object-fit: contain;
  background-color: #1a1a1a;
}

.card-img-fill {
  object-fit: fill;
}

.card-img-top-pos {
  object-position: top;
}

.card-footer {
  background-color: #3b4252; /* Nord gray-blue */
  color: #d8dee9;
  text-align: center;
  padding: 0.75rem;
  transition: background-color 0.2s ease;
}

/* Hover effect for card links affecting footer */
.card-footer:hover {
  background-color: #434c5e; /* slightly lighter hover tone */
}

.tags {
  margin: 0.75rem 0 0 0;
  padding-left: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.tags li {
  color: #000;
  font-weight: 500;
}
</style>
