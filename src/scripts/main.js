'use strict';

const treeList = document.querySelector('.tree');

function treeRecursion(ulChild) {
  const liChild = [...ulChild.children];

  if (liChild.length > 0) {
    liChild.forEach((item) => {
      const ulItem = item.querySelector('ul');

      if (ulItem) {
        const newSpan = document.createElement('span');

        newSpan.textContent = item.firstChild.textContent;

        newSpan.addEventListener('click', (e) => {
          ulItem.style.display =
            ulItem.style.display === 'none' ? 'block' : 'none';
        });
        item.firstChild.replaceWith(newSpan);

        treeRecursion(ulItem);
      }
    });
  }
}

treeRecursion(treeList);
