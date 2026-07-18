const container = document.querySelector('#container')
const cellButton = document.querySelector('#cellButton')

const containerSize = 800
var cellCount = 40

container.style.height = `${containerSize}px`
container.style.width = `${containerSize}px`

function createCells(cells) {
  for (i = 0; i < cells; i++) {
    const column = document.createElement('div')
    container.appendChild(column)
    let cellSize = containerSize / cellCount
    column.style.width = `${cellSize}px`
    for (j = 0; j < cells; j++) {
      let cell = document.createElement('div')
      cell.className = 'cell'
      column.appendChild(cell)

      cell.style.backgroundColor = 'white'
      //cell.style.width = `${cellSize}%`
      cell.style.height = `${cellSize}px`
      cell.addEventListener('mouseover', () => {
        cell.style.backgroundColor = 'gray'
      })
    }
  }
}

cellButton.addEventListener('click', () => {
  cellCount = prompt('Input new cell count')
  container.replaceChildren()
  createCells(cellCount)
})

//createCells()
//createCells(cellCount)
