'use strict';
(() => {
const copy = document.querySelector('#copy');
const snippet = document.querySelector('#snippet');
const status = document.querySelector('#feedback');
copy.addEventListener('click', async () => {
  const text = snippet.innerText.trim();
  try {
    await navigator.clipboard.writeText(text);
    if (snippet.innerText.trim() === text) status.textContent = '已复制当前代码。';
  } catch {
    if (snippet.innerText.trim() !== text) return;
    const selection = getSelection();
    selection.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(snippet);
    selection.addRange(range);
    status.textContent = '已选中代码，请手动复制。';
  }
});
copy.hidden = false;
const sample = {
  length: ['5.843','5.800','花萼长度的均值比中位数高 0.043 厘米。','summary(iris$Sepal.Length)'],
  width:  ['3.057','3.000','花萼宽度的均值比中位数高 0.057 厘米。','summary(iris$Sepal.Width)']
};
const controls = document.querySelector('#switch');
for (const button of controls.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    const [avg, med, note, expr] = sample[button.id];
    for (const other of controls.querySelectorAll('button')) other.setAttribute('aria-pressed',String(button === other));
    document.querySelector('#average').textContent = avg;
    document.querySelector('#median').textContent = med;
    document.querySelector('#explain').textContent = note;
    snippet.textContent = expr;
    status.textContent = '';
  });
}
controls.hidden = false;
document.querySelector('#stat-plain').hidden = true;

})();
