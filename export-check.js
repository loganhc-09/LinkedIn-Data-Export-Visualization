// The visitor chooses column labels. The file itself stays on their device.
(() => {
    const form = document.getElementById('export-columns');
    const suggestions = document.getElementById('export-options');
    function update() {
        const has = name => form.elements.namedItem(name).checked;
        const options = [];
        if (has('titles')) options.push(['Compare roles over time', '#network-shift']);
        if (has('company')) options.push(['Group connections by employer', '#network-universe']);
        if (has('company') && has('titles')) options.push(['Animate your network', '#network-forming']);
        if (has('posts')) options.push(['Compare posting and connection dates', '#posting-correlation']);
        suggestions.replaceChildren();
        for (const [text, href] of options) {
            const link = document.createElement('a');
            link.href = href;
            link.textContent = text;
            const row = document.createElement('li');
            row.append(link);
            suggestions.append(row);
        }
    }
    form.addEventListener('change', update);
    update();
    form.hidden = false;
})();
