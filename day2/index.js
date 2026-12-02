const fs = require('fs')

const waypoints = 'roygbvroygbvroygbv'.split('')

const getInstructions = () => {
  const fileContent = fs.readFileSync('input.txt', { encoding: 'utf-8' })

  return fileContent.split('')
}

const stepsToWaypoint = (currentWaypoint, nextWaypoint) => {
  // easier than fixing the slicing logic lmao
  if (currentWaypoint === nextWaypoint) {
    return 6
  }

  const slicedWaypoints = waypoints.slice(waypoints.indexOf(currentWaypoint))

  const nextWaypointIndex = slicedWaypoints.indexOf(nextWaypoint)
  return nextWaypointIndex
}

const traverse = (startingWaypoint, instructions) => {
  let currentWaypoint = startingWaypoint
  let distanceTravelled = 0

  instructions.forEach((nextWaypoint) => {
    distanceTravelled += stepsToWaypoint(currentWaypoint, nextWaypoint)
    currentWaypoint = nextWaypoint
  })

  return distanceTravelled
}

const main = () => {
  const arr = getInstructions()

  console.log(traverse('r', arr))
}

main()
