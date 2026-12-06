readFile(3, 1, function (lines)
{

    let count = 0;
    for (let topLeftRow = 0; topLeftRow < lines.length; topLeftRow++)
    {
        const line = lines[topLeftRow];
        for (let topLeftCol = 0; topLeftCol < line.length; topLeftCol++)
        {
            //find a tree and assume it is the top left corner of a potential square
            if (line[topLeftCol] === '#')
            {
                //look at any row on or below where the tree is
                for (let topRightRow = topLeftRow; topRightRow < lines.length; topRightRow++)
                {
                    //look at any column PAST where the tree is
                    for (let topRightCol = topLeftCol + 1; topRightCol < lines[topRightRow].length; topRightCol++)
                    {
                        //check for potential top right corner tree    
                        if (lines[topRightRow][topRightCol] === '#')
                        {
                            //calculate where the bottom corners should be
                            const colDiff = topRightCol - topLeftCol;
                            const rowDiff = topRightRow - topLeftRow;

                            const bottomRightRow = topRightRow + colDiff;
                            const bottomRightCol = topRightCol - rowDiff;

                            const bottomLeftRow = topLeftRow + colDiff;
                            const bottomLeftCol = topLeftCol - rowDiff;

                            //check if the calculated bottom corners are within bounds and contain trees
                            if (
                                bottomRightRow < lines.length && bottomRightCol < lines[0].length &&
                                bottomLeftRow < lines.length && bottomLeftCol >= 0 &&
                                lines[bottomRightRow][bottomRightCol] === '#' &&
                                lines[bottomLeftRow][bottomLeftCol] === '#'
                            )
                            {
                                count++;
                            }
                        }
                    }
                }
            }
        }
    }
    console.log(`Total squares found: ${count}`);



},);