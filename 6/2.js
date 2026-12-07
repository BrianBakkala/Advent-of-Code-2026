const grid = {};
let historicalMap = {};


const file = 1;
readFile(6, file, function (input)
{

    let banned = [];
    let sorted = [];
    let corners = [];

    let map = {};
    let rings = {};

    let iterations = 0;

    do
    {
        map = {};
        for (const line of input)
        {
            // create a hashmap of all the lights and their connections
            // isolate and then exclude lights on the outer edge with each iteration
            // slowly progressing towards the center light
            let [start, ends] = line.split("-");
            start = +start;
            ends = ends.split(",").map(Number);
            if (!banned.includes(start))
            {
                map[start] = [...ends.filter(x => !banned.includes(x)), ...(map[start] ?? [])].unique();
            }
            for (const end of ends)
            {
                if (!banned.includes(end) && !banned.includes(start))
                {
                    map[end] = [...(map[end] ?? []), start].unique();
                }
            }

        }

        const outers = Object.entries(map)
            .filter(([key, value]) => value.length < 4)
            .map(([key, value]) => +key);


        // sort based on length. the outermost lights will have the least connections, and 
        // the innermost lights will have the most connections
        sorted = Object.entries(map)
            .sort((a, b) => a[1].length - b[1].length);

        rings[iterations] = { size: Math.sqrt(sorted.length), members: [...outers] };
        if (iterations === 0)
        {
            corners = sorted.filter(([key, value]) => value.length === 2);
            historicalMap = JSON.parse(JSON.stringify(map));
        }

        console.log("#", "Remaining: ", sorted.length);

        banned.push(...outers);

        iterations++;
    } while (sorted.length > 1);


    const middleLight = sorted.last()[0];
    const firstCorner = corners[0][0];


    // iterate through rings of lights
    for (let ringIndex in Object.values(rings))
    {
        ringIndex = +ringIndex;

        //grab lights in the current ring
        const ring = Object.values(rings)[ringIndex];

        //grab top left light
        let light = ringIndex == 0 ?
            +firstCorner :
            getCommonNeighbors(
                getLight(ringIndex - 1, +ringIndex),
                getLight(+ringIndex, ringIndex - 1),
                rings[ringIndex - 1].members
            )[0];

        grid[light] = { x: ringIndex, y: ringIndex };

        // ring of lights
        let addRing = [+light];

        //lights left to add from ring
        let subtractRing = [...ring.members].filter(l => l !== +light);

        let x = +ringIndex;
        let y = +ringIndex;

        while (subtractRing.length > 0)
        {
            let nextLight;

            if (historicalMap[light].filter(l => subtractRing.includes(l)).length === 1 || ringIndex === 0)
            {
                // if there is only one option, take it
                nextLight = historicalMap[light].find(l => subtractRing.includes(l));
            }
            else
            {
                //otherwise, choose clockwise neighbor, starting from top left
                const options = historicalMap[light].filter(l => subtractRing.includes(l));
                const banList = [...rings[ringIndex - 1].members, light];

                const commonNeighbor = getCommonNeighbors(
                    light,
                    getLight(ringIndex + 1, ringIndex - 1),
                    banList)[0];

                nextLight = options.find(l => l === commonNeighbor);
            }

            //add/remove from lists
            subtractRing = subtractRing.filter(l => l !== nextLight);
            addRing.push(nextLight);
            light = nextLight;


            // calculate coordinates in clockwise spiral
            if (y === +ringIndex && x < ((ring.size - 1) + ringIndex))
                x++;
            else if (x === ((ring.size - 1 + ringIndex)) && y < ((ring.size - 1) + ringIndex))
                y++;
            else if (x === +ringIndex && y > +ringIndex)
                y--;
            else if (y === ((ring.size - 1 + ringIndex)))
                x--;

            //place
            grid[nextLight] = { x, y };
        }

    }

    const gridArray = [];

    ///visualize grid and convert to 2d array
    const gridSize = Math.sqrt(Object.keys(grid).length);
    for (let i = 0; i < gridSize; i++)
    {
        let str = "";
        for (let j = 0; j < gridSize; j++)
        {
            const light = Object.entries(grid).find(([key, value]) => value.x === j && value.y === i)?.[0];
            const text = light ?? ".";

            // push to 2d array for later transformations
            if (light)
            {
                gridArray[i] = gridArray[i] ?? [];
                gridArray[i][j] = +light;
            }

            str += text.toString().padStart(5, " ");
        }
        console.log(str);
    }


    const givens = {
        1: {
            1: { x: 47, y: 30 },
            2: { x: 29, y: 59 },
            3: { x: 56, y: 35 },

            target: 2026
        },
        0: {
            1: { x: 11, y: 20 },
            2: { x: 10, y: 22 },
            3: { x: 12, y: 20 },
            target: 7
        }
    }[file];


    const transformations = {
        mirrors: ["none", "horizontal", "vertical", "horizontalVertical"],
        rotations: [1, 2, 3]
    };

    for (const mirrorName of transformations.mirrors)
    {
        const mirrorFunction = array => array.mirror(mirrorName);

        for (const rotationName of transformations.rotations)
        {
            const rotationFunction = array => array.rotate(rotationName);

            let newGridArray = mirrorFunction(gridArray.map(row => [...row]));
            newGridArray = rotationFunction(newGridArray);


            //offset
            const xOffset = givens[1].x - findTarget(newGridArray, 1).x;
            const yOffset = givens[1].y - findTarget(newGridArray, 1).y;

            newGridArray = offsetGridArray(newGridArray, xOffset, yOffset);

            //check other two
            if (
                newGridArray[givens[2].y]?.[givens[2].x] == 2 &&
                newGridArray[givens[3].y]?.[givens[3].x] == 3)
            {
                console.log(mirrorName, rotationName); // "rotate0", "rotate90", etc.

                //find target
                const coords = findTarget(newGridArray, givens.target);
                console.log(`${coords.x},${coords.y}`);
            }
        }
    }


});




///HELPERS 

function getLight(x, y)
{
    const potentialLight = Object.entries(grid)
        .find(([key, value]) => value.x === +x && value.y === +y);

    if (!potentialLight) return null;

    return +potentialLight[0];
}

//look for neighbors shared by both light ids
function getCommonNeighbors(light1, light2, banned)
{
    const neighbors1 = historicalMap[light1].filter(l => !banned.includes(l));
    const neighbors2 = historicalMap[light2].filter(l => !banned.includes(l));
    return neighbors1.filter(l => neighbors2.includes(l));
}


//shift grid to match given coordinates
function offsetGridArray(array, xOffset, yOffset)
{
    let newArray = [];
    for (let i = 0; i < array.length; i++)
    {
        newArray[i + yOffset] = newArray[i + yOffset] ?? [];
        for (let j = 0; j < array.length; j++)
        {
            newArray[i + yOffset][j + xOffset] = array[i][j];
        }
    }
    return newArray;
}


//find target
function findTarget(array, target)
{
    for (const r in array)
    {
        for (c in array[r])
        {
            if (array[r][c] === target)
            {
                return { x: +c, y: +r };
            }
        }
    }
}
