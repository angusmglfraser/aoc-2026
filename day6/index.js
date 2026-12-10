const fs = require('fs')

const getNodes = () => {
    const fileContent = fs.readFileSync('input.txt', {encoding: 'utf-8'});
    const lines = fileContent.split('\n');
    const map = {};

    lines.forEach(line => {
        const [root, rawConnections] = line.split('-');
        const connections = rawConnections.split(',');
        if (!map[root]) {
            map[root] = new Set();
        }

        connections.forEach(node => {
            map[root].add(node);
            if (!map[node]) {
                map[node] = new Set();
            }
            map[node].add(root);
        })
    });

    return map;
}

const part1 = () => {
    const nodes = getNodes();
    console.log('nodecount: ', Object.keys(nodes).length)

    // keep peeling away outer layers until one central node remains
    while (Object.keys(nodes).length > 1) {
        let corners = Object.keys(nodes).filter(key => nodes[key].size === 2);
        let edges = Object.keys(nodes).filter(key => nodes[key].size === 3);

        [...corners, ...edges].forEach(node => {
            Object.keys(nodes).forEach(key => {
                nodes[key].delete(node);
            });
            delete nodes[node];
        });
    }
    console.log(nodes);
}

const part2 = () => {
    const nodes = getNodes();
    
    // unfold the square
    const sideLength = Math.sqrt(Object.keys(nodes).length);
    const grid = Array.from({length: sideLength}, () => Array.from({length: sideLength}))

    const corners = Object.keys(nodes).filter(key => nodes[key].size === 2);
    const edges = new Set(Object.keys(nodes).filter(key => nodes[key].size === 3));
    
    // populate the outer ring
    grid[0][0] = corners[0]
    let xEdgePrev = grid[0][0];
    let yEdgePrev = grid[0][0];
    for (let offset = 1; offset < sideLength - 1; offset++) {
        let xEdgeNext = edges.keys().find(x => nodes[x].has(xEdgePrev));
        edges.delete(xEdgeNext);
        let yEdgeNext = edges.keys().find(x => nodes[x].has(yEdgePrev));
        edges.delete(yEdgeNext);

        grid[offset][0] = xEdgeNext;
        grid[0][offset] = yEdgeNext;
        xEdgePrev = xEdgeNext;
        yEdgePrev = yEdgeNext;
    }
    grid[0][sideLength - 1] = corners.find(x => nodes[x].has(grid[0][sideLength - 2]));
    grid[sideLength - 1][0] = corners.find(x => nodes[x].has(grid[sideLength - 2][0]));
    grid[sideLength - 1][sideLength - 1] = corners.find(x => !grid.flat().includes(x));

    xEdgePrev = grid[0][sideLength - 1];
    yEdgePrev = grid[sideLength - 1][0];
    for (let offset = 1; offset < sideLength - 1; offset++) {
        let xEdgeNext = edges.keys().find(x => nodes[x].has(xEdgePrev));
        edges.delete(xEdgeNext)
        let yEdgeNext = edges.keys().find(x => nodes[x].has(yEdgePrev));
        edges.delete(yEdgeNext);

        grid[offset][sideLength - 1] = xEdgeNext;
        grid[sideLength - 1][offset] = yEdgeNext;
        xEdgePrev = xEdgeNext;
        yEdgePrev = yEdgeNext;
    }

    // fill in the inside based on neighbours
    let unusedNodes = new Set(Object.keys(nodes).filter(x => !grid.flat().includes(x)));
    for (let x = 1; x < sideLength - 1; x++) {
        for (let y = 1; y < sideLength - 1; y++) {
            grid[x][y] = unusedNodes.keys().find(num => {
                if (nodes[num].has(grid[x-1][y]) && nodes[num].has(grid[x][y-1])) {
                    unusedNodes.delete(num);
                    return true;
                }
                return false;
            })
        }
    }
    
    // console.log(grid);
    grid.forEach(row => {
        console.log(row.join(','))
    })

    // find location of 1 2 and 3 to determine where we go from here 
}

// part1();
part2();