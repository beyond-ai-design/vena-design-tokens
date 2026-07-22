const groups = [
  ["Text",[
    ["Primary","--vena-colors-text-text-primary-900","Headings, titles, and key values"],
    ["Secondary","--vena-colors-text-text-secondary-700","Body copy and descriptions"],
    ["Tertiary","--vena-colors-text-text-tertiary-600","Metadata and supporting labels"],
    ["Placeholder","--vena-colors-text-text-placeholder","Empty input guidance"],
    ["Brand","--vena-colors-text-text-brand-secondary-700","Links and branded text"]
  ]],
  ["Background",[
    ["Primary","--vena-colors-background-bg-primary","Cards, dialogs, and main surfaces"],
    ["Secondary","--vena-colors-background-bg-secondary","Nested supporting surfaces"],
    ["Tertiary","--vena-colors-background-bg-tertiary","Page canvas and muted regions"],
    ["Brand subtle","--vena-colors-background-bg-brand-primary","Selected and highlighted areas"],
    ["Brand solid","--vena-colors-background-bg-brand-solid","Primary actions and emphasis"]
  ]],
  ["Border",[
    ["Primary","--vena-colors-border-border-primary","Controls and strong separators"],
    ["Secondary","--vena-colors-border-border-secondary","Cards and subtle dividers"],
    ["Tertiary","--vena-colors-border-border-tertiary","Lowest-emphasis separation"],
    ["Brand","--vena-colors-border-border-brand","Selected and brand-active states"],
    ["Error","--vena-colors-border-border-error","Invalid controls"]
  ]],
  ["Status",[
    ["Success","--vena-colors-background-bg-success-primary","Completed and positive states"],
    ["Warning","--vena-colors-background-bg-warning-primary","Attention without failure"],
    ["Error","--vena-colors-background-bg-error-primary","Failure and destructive feedback"],
    ["Success icon","--vena-colors-foreground-fg-success-primary","Success foregrounds"],
    ["Warning icon","--vena-colors-foreground-fg-warning-primary","Warning foregrounds"]
  ]]
];

function render() {
  document.querySelectorAll("[data-token-target]").forEach(target => {
    const panel = target.closest(".mode");
    target.replaceChildren();
    groups.forEach(([name,tokens]) => {
      const group = document.createElement("section");
      group.className = "tokenGroup";
      group.innerHTML = "<h3>"+name+"</h3>";
      tokens.forEach(([label,token,usage]) => {
        const value = getComputedStyle(panel).getPropertyValue(token).trim() || "Not defined";
        const row = document.createElement("button");
        row.className = "token";
        row.innerHTML = '<span class="swatch" style="background:'+value+'"></span><span><b>'+label+'</b><small>'+usage+'</small></span><span><code>'+token.replace("--vena-","")+'</code><small>'+value+'</small></span>';
        row.onclick = async () => { await navigator.clipboard.writeText("var("+token+")"); row.dataset.copied="true"; setTimeout(()=>delete row.dataset.copied,800); };
        group.append(row);
      });
      target.append(group);
    });
  });
}

document.querySelectorAll("[data-brand]").forEach(button => button.onclick = () => {
  document.documentElement.dataset.venaBrand = button.dataset.brand;
  document.querySelectorAll("[data-brand]").forEach(item => item.setAttribute("aria-pressed",String(item===button)));
  requestAnimationFrame(render);
});
render();
