export default function decorate(block) {
  const wrapper = document.createElement('div');
  wrapper.className = 'editorial-content';
  wrapper.innerHTML = block.innerHTML;
  block.textContent = '';
  block.append(wrapper);
}
