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

const getNextBiggestInstruction = (currentWaypoint, instructionSet) => {
  if (instructionSet.has(currentWaypoint)) {
    return { nextWaypoint: currentWaypoint, distance: 6 }
  }

  const slice = waypoints.slice(waypoints.indexOf(currentWaypoint), waypoints.indexOf(currentWaypoint) + 6)
  const nextWaypoint = slice.findLast(val => instructionSet.has(val))
  const distance = slice.indexOf(nextWaypoint)

  return { nextWaypoint, distance }
}

const getMaxDistance = (startingWaypoint, instructions) => {
  // no need to map out the whole traversal, just keep finding the next furthest waypoint
  // and calculate how far you get with it based on how many times it appears in the input

  let instructionSet = new Set(instructions)
  let currentWaypoint = startingWaypoint
  let totalDistance = 0

  while (instructionSet.size > 0) {
    const { nextWaypoint, distance } = getNextBiggestInstruction(currentWaypoint, instructionSet)
    const count = instructions.filter(x => x === nextWaypoint).length

    // the distance to the first instance, plus 6 more for every recurring instance of the
    // waypoint in the input
    totalDistance += distance + ((count - 1) * 6)
    instructionSet.delete(nextWaypoint)
    currentWaypoint = nextWaypoint
  }

  return totalDistance
}

const main = () => {
  const arr = getInstructions()

  console.log(traverse('r', arr))

  console.log(getMaxDistance('r', arr))
}

main()
