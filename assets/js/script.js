fetch(`https://bhop.gay/sites`)
.then(async (resp) => {
    if (!resp.ok) return;
    const sites = (await resp.text()).split("\n")
    const frag = document.createDocumentFragment();

    for (site of sites) {
        site = site.replace("\r", "")
        const link = document.createElement("a");
        link.href = `https://${site}`;
        link.innerText = site;
        frag.append(link);
        
        const seperator = document.createTextNode(" / ");
        frag.append(seperator)
    }

    frag.lastChild.remove();

    document.getElementById("ring").append(frag);
})

