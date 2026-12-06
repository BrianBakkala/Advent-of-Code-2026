readFile(3, 1, function (lines)
{

    let count = 0;
    for (let topLeftRow = 0; topLeftRow < lines.length; topLeftRow++)
    {
        const line = lines[topLeftRow];
        for (let leftCol = 0; leftCol < line.length; leftCol++)
        {
            //find a tree and assume it is the top left corner of a potential square
            if (line[leftCol] !== '#') continue;

            //look for any tree on the same line after the current tree
            for (let rightCol = leftCol + 1; rightCol < line.length; rightCol++)
            {
                if (line[rightCol] !== '#') continue;

                //calculate the distance between the two trees
                const colDiff = rightCol - leftCol;

                //calculate the potential bottom corners based on the distance
                const bottomRow = topLeftRow + colDiff;

                //check if the calculated bottom corners are within bounds and contain trees
                if (
                    bottomRow < lines.length && leftCol >= 0 &&
                    bottomRow < lines.length && rightCol < line.length &&
                    lines[bottomRow][leftCol] === '#' &&
                    lines[bottomRow][rightCol] === '#'
                )
                {
                    // console.log(`Found square with corners at: (${topLeftRow}, ${leftCol}), (${topLeftRow}, ${rightCol}), (${bottomRow}, ${leftCol}), (${bottomRow}, ${rightCol})`);
                    count++;
                }
            }
        }
    }
    console.log(`Total squares found: ${count}`);



},);