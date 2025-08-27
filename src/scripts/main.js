'use strict';

const treeList = document.querySelector('.tree');


function treeRecursion(ulChild) {
  const liChild = [...ulChild.children];

  if (liChild.length > 0) {
    liChild.forEach((item) => {
      const ulItem = item.querySelector('ul');

      if (ulItem) {
        item.addEventListener('click', (e) => {
          e.stopPropagation();

          ulItem.style.display =
            ulItem.style.display === 'none' ? 'block' : 'none';
        });

        treeRecursion(ulItem);
      }
    });
  }
}

treeRecursion(treeList);
