---
layout: plain
---
<style>
    .social-div {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    a.social-link, a.social-link:link, a.social-link:visited {
        color: inherit;
        text-decoration: none;
        margin: 0;
    }
    a.social-link:hover {
        text-decoration: underline;
    }
</style>

<h1 align="center">Denny Nguyen</h1><br>
<div align="center"><img src="{{ '/assets/portrait.jpg' | relative_url }}" style="border-radius: 50%" width="250" height="250"></div><br>
<h2 style="font-size: 1.5em"><div align="center">Comp Sci Graduate | Software/Game Developer | Tech Enthusiast</div></h2><br>


<div style="display: flex; justify-content: center; align-items: center;">
  <div style="display: flex; flex-direction: column; gap: 16px; width: max-content;">
    <div class="social-div">
      <img src="{{ '/assets/email.png' | relative_url }}" width="24" height="24">
      <span id="contact-email">Loading...</span>
    </div>
    <div class="social-div">
      <img src="{{ '/assets/linkedin.png' | relative_url }}" width="24" height="24">
      <a class="social-link" href="https://www.linkedin.com/in/denny-n/">denny-n</a>
    </div>
    <div class="social-div">
      <img src="{{ '/assets/github.png' | relative_url }}" width="24" height="24">
      <a class="social-link" href="https://github.com/denny-n">denny-n</a>
    </div>
  </div>
</div>

<script>
  document.addEventListener("DOMContentLoaded", () => {
    // Email assembly
    const user = "denny-nguyen";
    const domain = "outlook.com";
    const emailEl = document.getElementById("contact-email");
    emailEl.innerHTML = `<a class="social-link" href="mailto:${user}@${domain}">${user}@${domain}</a>`;
  });
</script>