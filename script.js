const container = document.querySelector('#container')

const cellCount = 16

function createCells() {
  for (i = 0; i < cellCount; i++) {
    let cell = document.createElement('div')
    container.appendChild(cell)
  }
}

createCells()
