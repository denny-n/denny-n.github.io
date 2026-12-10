---
layout: page
title: Skills
permalink: /skills/
---

{%- assign page_data = site.skills_page -%}

<link rel="stylesheet" href="{{ '/assets/list.css' | relative_url }}">

<noscript>
  <style>
    .collapsible-content {
      max-height: none !important;
      overflow: visible !important;
    }
    
    .collapsible-button:after {
      content: '' !important;
    }

    .active:after {
      content: '' !important;
    }
  </style>
</noscript>

<!-- Container for your list -->
<div class="button-list">
  {%- if page_data -%}
    {%- for section in page_data -%}
      <button type="button" class="collapsible-button">{{ section.header }}</button>
      <div class="collapsible-content">
        {%- for page in section.pages -%}
        <a href="{{ page.url | relative_url }}" class="nav-card">
          <span class="nav-header">{{ page.title }}</span>
          <svg class="nav-arrow" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        {%- endfor -%}
      </div>
    {%- endfor -%}
  {%- endif -%}
</div>

<script src="{{ '/assets/list.js' | relative_url }}"></script>