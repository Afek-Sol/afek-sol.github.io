const urls = [
  "https://github.com/Afek-Sulimani",
  "https://github.com/Afek-Sulimani/personal-attendance",
  "https://github.com/Afek-Sulimani/Travel-planning-project",
  "https://github.com/Afek-Sulimani/Pacman_Project",
  "https://github.com/user-attachments/assets/1917c1f4-1779-4b25-a22f-6face5e39c55",
];
for (const url of urls) {
  let r = await fetch(url, { method: "HEAD", redirect: "follow" });
  if (r.status === 403) {
    r = await fetch(url, { redirect: "follow" });
    await r.body?.cancel();
  }
  console.log(r.status, url);
  if (!r.ok) process.exitCode = 1;
}
